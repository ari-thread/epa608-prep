(function () {
  "use strict";
  const API = "https://license.608fieldprep.com";
  const $ = id => document.getElementById(id);
  const status = $("cs-restore-status");
  let busy = false;

  async function post(path, body) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);
    try {
      const res = await fetch(API + path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        credentials: "omit",
        cache: "no-store",
        signal: controller.signal
      });
      if (!res.ok) {
        let data = null;
        try { data = await res.json(); } catch (_) { /* generic message below */ }
        throw new Error(data && data.error ? data.error : "The download is temporarily unavailable. Please try again shortly.");
      }
      return path === "/download" ? await res.blob() : await res.json();
    } finally { clearTimeout(timer); }
  }

  async function run(form, details) {
    if (busy) return;
    busy = true;
    const buttons = document.querySelectorAll("#restore button");
    buttons.forEach(b => { b.disabled = true; });
    status.textContent = "Checking your purchase with Stripe…";
    try {
      const license = await post("/restore", Object.assign({ product: "cheat-sheet" }, details));
      if (!license.ok || !license.token) throw new Error("The purchase could not be verified.");
      const blob = await post("/download", { token: license.token });
      const url = URL.createObjectURL(new Blob([blob], { type: "application/pdf" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = "608-609-cheat-sheet.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      form.reset();
      status.textContent = "Purchase verified. Your PDF download has started.";
    } catch (err) {
      status.textContent = err && err.name !== "TypeError" && err.name !== "AbortError" && err.message
        ? err.message : "Could not reach the license server. Check your connection and try again.";
    } finally {
      busy = false;
      buttons.forEach(b => { b.disabled = false; });
    }
  }

  $("cs-restore").addEventListener("submit", e => {
    e.preventDefault();
    run(e.target, { email: $("cs-email").value.trim(), last4: $("cs-last4").value.trim() });
  });
  $("cs-code-restore").addEventListener("submit", e => {
    e.preventDefault();
    let code = $("cs-code").value.trim();
    try {
      if (/^https?:\/\//i.test(code)) code = new URL(code).searchParams.get("session_id") || "";
    } catch (_) { code = ""; }
    run(e.target, { email: $("cs-code-email").value.trim(), session_id: code || "invalid" });
  });
})();
