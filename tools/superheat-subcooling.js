/* Superheat and subcooling calculator. Uses window.PT_DATA (tools/pt-data.js). Runs entirely in the browser. */
(function () {
  "use strict";
  var data = window.PT_DATA;
  var $ = function (id) { return document.getElementById(id); };
  var sel = $("ref"), mode = $("mode"), pIn = $("pressure"), tIn = $("temp"), pUnit = $("punit"), tUnit = $("tunit");
  var out = $("result");

  Object.keys(data).forEach(function (k) {
    var o = document.createElement("option");
    o.value = k; o.textContent = data[k].name + (data[k].blend ? " (blend)" : "");
    sel.appendChild(o);
  });
  sel.value = "r-410a";

  function toF(v, unit) { return unit === "C" ? v * 1.8 + 32 : v; }
  function fromF(v, unit) { return unit === "C" ? (v - 32) / 1.8 : v; }
  function toPsig(v, unit) {
    if (unit === "psig") return v;
    if (unit === "psia") return v - 14.6959;
    if (unit === "bar") return v * 14.503774 - 14.6959; /* bar absolute */
    if (unit === "kpa") return v * 0.14503774 - 14.6959; /* kPa absolute */
    return v;
  }

  /* Invert a pressure column: return saturation temperature in °F, or null if out of range. */
  function satTemp(temps, col, p) {
    if (p < col[0] || p > col[col.length - 1]) return null;
    var lo = 0, hi = col.length - 1;
    while (hi - lo > 1) {
      var mid = (lo + hi) >> 1;
      if (col[mid] <= p) lo = mid; else hi = mid;
    }
    var span = col[hi] - col[lo];
    var f = span === 0 ? 0 : (p - col[lo]) / span;
    return temps[lo] + f * (temps[hi] - temps[lo]);
  }

  function fmt(n, d) { return (Math.round(n * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d); }

  function updateModeLabels() {
    var d = data[sel.value];
    var opts = mode.options;
    opts[0].textContent = d.blend ? "Superheat (suction pressure, dew point)" : "Superheat (suction pressure)";
    opts[1].textContent = d.blend ? "Subcooling (liquid pressure, bubble point)" : "Subcooling (liquid pressure)";
    $("blend-note").hidden = !d.blend;
  }

  function calc() {
    var d = data[sel.value];
    var p = parseFloat(pIn.value), t = parseFloat(tIn.value);
    if (isNaN(p) || isNaN(t)) { out.innerHTML = '<p class="muted">Enter a pressure and a line temperature.</p>'; return; }
    var psig = toPsig(p, pUnit.value);
    var tF = toF(t, tUnit.value);
    var sh = mode.value === "sh";
    var col = sh ? d.dew : d.bubble;
    var ts = satTemp(d.t, col, psig);
    var tu = tUnit.value === "C" ? "°C" : "°F";
    var du = tUnit.value === "C" ? "K" : "°F";
    if (ts === null) {
      out.innerHTML = '<p class="notice">That pressure is outside this chart\'s range for ' + d.name + ' (' + fmt(col[0], 1) + ' to ' + fmt(col[col.length - 1], 1) + ' psig). Check the refrigerant and the pressure units.</p>';
      return;
    }
    var diffF = sh ? tF - ts : ts - tF;
    var diff = tUnit.value === "C" ? diffF / 1.8 : diffF;
    var tsOut = fromF(ts, tUnit.value);
    var label = sh ? "Superheat" : "Subcooling";
    var point = d.blend ? (sh ? "dew point (saturated vapor)" : "bubble point (saturated liquid)") : "saturation temperature";
    var warn = "";
    if (diffF < 0) {
      warn = sh
        ? '<p class="notice">Negative superheat means the measured vapor is colder than saturation, which is not possible for superheated vapor. Check the readings, the refrigerant, and the units.</p>'
        : '<p class="notice">Negative subcooling means the measured liquid is warmer than saturation. Check the readings, the refrigerant, and the units.</p>';
    }
    out.innerHTML =
      '<div class="calc-out"><div><span class="muted">Saturation pressure</span><strong>' + fmt(psig, 1) + ' psig</strong></div>' +
      '<div><span class="muted">' + point.charAt(0).toUpperCase() + point.slice(1) + '</span><strong>' + fmt(tsOut, 1) + ' ' + tu + '</strong></div>' +
      '<div class="big"><span class="muted">' + label + '</span><strong>' + fmt(diff, 1) + ' ' + du + '</strong></div></div>' +
      '<p class="fine">' + (sh ? "Superheat = line temperature − " + point + "." : "Subcooling = " + point + " − line temperature.") + ' Compare with the equipment manufacturer\'s target.</p>' + warn;
  }

  [sel, mode, pUnit, tUnit].forEach(function (el) { el.addEventListener("change", function () { updateModeLabels(); calc(); }); });
  [pIn, tIn].forEach(function (el) { el.addEventListener("input", calc); });
  $("calc-form").addEventListener("submit", function (e) { e.preventDefault(); calc(); });
  updateModeLabels();
  calc();
})();
