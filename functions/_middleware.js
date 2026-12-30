const legacyHosts = new Set([
  "epa608-prep-9sv.pages.dev",
  "www.608fieldprep.com",
]);

const publicCheatSheetPaths = new Set([
  "/cheat-sheet",
  "/cheat-sheet/",
  "/cheat-sheet/index",
  "/cheat-sheet/index.html",
  "/cheat-sheet/restore.js",
  "/cheat-sheet/save-code.js",
  "/cheat-sheet/preview-1.png",
  "/cheat-sheet/preview-2.png",
]);

// Retired paths are rejected before accessing assets or cached copies.
const retiredCheatSheetSegments = new Set([
  "e06aa80b6ba21e2b12153d6f28f21dcb5298f6e7df68093bb520ce947d8798ae",
  "eeaa183512d467fb9fa2c522af3be91796d20d9b0e8e4cbc951c1f25baa71996",
  "5b491cf55a819ae5dcccec800d2a541c867e3a2669c88930eee5f8fd2533cf5a"
]);

async function isRetired(path) {
  const segment = path.split("/")[2] || "";
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(segment));
  const hex = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
  return retiredCheatSheetSegments.has(hex);
}

function notFound() {
  return new Response("Not found", {
    status: 404,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

function privateResponse(response, body = response.body) {
  const result = new Response(body, response);
  result.headers.set("Cache-Control", "private, no-store");
  result.headers.set("X-Robots-Tag", "noindex, nofollow");
  result.headers.set("Referrer-Policy", "no-referrer");
  return result;
}

export async function onRequest(context) {
  const { request } = context;
  const url = new URL(request.url);
  const host = (request.headers.get("Host") || url.host)
    .toLowerCase()
    .replace(/:\d+$/, "")
    .replace(/\.$/, "");

  if (
    url.hostname !== "608fieldprep.com" &&
    (legacyHosts.has(host) || legacyHosts.has(url.hostname))
  ) {
    return new Response(null, {
      status: 301,
      headers: {
        Location: "https://608fieldprep.com" + url.pathname + url.search,
        "Referrer-Policy": "no-referrer",
      },
    });
  }

  let path;
  try {
    path = decodeURIComponent(url.pathname);
  } catch {
    return context.next();
  }

  if (!path.startsWith("/cheat-sheet/") || publicCheatSheetPaths.has(path)) {
    return context.next();
  }

  // Pages serves the homepage with status 200 for missing assets.
  // Convert that fallback into a real 404 for private cheat sheet paths.
  if (await isRetired(path)) return notFound();

  const isPdf = /^\/cheat-sheet\/d-[A-Za-z0-9_-]+\/[^/]+\.pdf$/.test(path);
  const isPage = /^\/cheat-sheet\/(?:thanks-[A-Za-z0-9_-]+|download)(?:\.html)?$/.test(path);
  if (!isPdf && !isPage) return notFound();

  const response = await context.next();
  if (response.status >= 300 && response.status < 400) {
    return isPage ? privateResponse(response) : notFound();
  }

  const type = (response.headers.get("Content-Type") || "").toLowerCase();
  if (isPdf) {
    if ((response.status === 200 || response.status === 206) && type.startsWith("application/pdf")) {
      return privateResponse(response);
    }
    return notFound();
  }

  if (!response.ok || !type.startsWith("text/html")) return notFound();
  let body;
  if (request.method === "HEAD") {
    const get = await context.env.ASSETS.fetch(new Request(request.url, { method: "GET" }));
    body = await get.text();
  } else {
    body = await response.text();
  }
  if (!body.includes("<title>Your 608 &amp; 609 Cheat Sheet download | 608 Field Prep</title>")) {
    return notFound();
  }
  return privateResponse(response, request.method === "HEAD" ? null : body);
}
