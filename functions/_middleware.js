const legacyHosts = new Set([
  "epa608-prep-9sv.pages.dev",
  "www.608fieldprep.com",
]);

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

  return context.next();
}
