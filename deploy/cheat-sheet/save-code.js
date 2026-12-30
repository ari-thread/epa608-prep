(function () {
  "use strict";
  const code = new URLSearchParams(location.search).get("session_id") || "";
  if (!/^cs_live_[A-Za-z0-9]+$/.test(code) || code.length > 255) return;
  document.getElementById("cs-saved-code").value = code;
  document.getElementById("cs-save").hidden = false;
})();
