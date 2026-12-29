/* EPA leak-rate calculator, 40 CFR 82.152 definitions of Annualizing Method and Rolling Average Method. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var THRESH = { ipr: 30, commercial: 20, comfort: 10 };
  var NAMES = { ipr: "industrial process refrigeration", commercial: "commercial refrigeration", comfort: "comfort cooling or other covered appliance" };

  function num(id) { var v = parseFloat($(id).value); return isNaN(v) ? null : v; }
  function fmt(n) { return (Math.round(n * 10) / 10).toFixed(1); }

  function verdict(rate, type) {
    var th = THRESH[type];
    var over = rate > th;
    return '<p class="' + (over ? "calc-bad" : "calc-good") + '">' + (over ? "Above" : "Not above") + ' the ' + th + '% threshold for ' + NAMES[type] + '.</p>';
  }

  function annualizing() {
    var added = num("a-added"), charge = num("a-charge"), days = num("a-days"), type = $("a-type").value;
    var out = $("a-result");
    if (added === null || charge === null || days === null) { out.innerHTML = '<p class="muted">Enter the pounds added, the full charge, and the days since refrigerant was last added.</p>'; return; }
    if (charge <= 0 || added < 0 || days < 0) { out.innerHTML = '<p class="notice">Full charge must be above zero, and pounds and days cannot be negative.</p>'; return; }
    var used = Math.min(days, 365);
    var note = "";
    if (used === 0) { out.innerHTML = '<p class="notice">Enter at least 1 day since refrigerant was last added.</p>'; return; }
    var rate = (added / charge) / (used / 365) * 100;
    if (days > 365) note = '<p class="fine">More than 365 days have passed, so the method uses 365 days.</p>';
    out.innerHTML = '<div class="calc-out"><div class="big"><span class="muted">Annualizing leak rate</span><strong>' + fmt(rate) + '%</strong></div></div>' +
      '<p class="fine">(' + added + ' lb ÷ ' + charge + ' lb) ÷ (' + used + ' days ÷ 365) × 100 = ' + fmt(rate) + '%</p>' + note + verdict(rate, type) + chargeNote(charge);
  }

  function rolling() {
    var added = num("r-added"), charge = num("r-charge"), type = $("r-type").value;
    var out = $("r-result");
    if (added === null || charge === null) { out.innerHTML = '<p class="muted">Enter the pounds added over the period and the full charge.</p>'; return; }
    if (charge <= 0 || added < 0) { out.innerHTML = '<p class="notice">Full charge must be above zero, and pounds cannot be negative.</p>'; return; }
    var rate = added / charge * 100;
    out.innerHTML = '<div class="calc-out"><div class="big"><span class="muted">Rolling average leak rate</span><strong>' + fmt(rate) + '%</strong></div></div>' +
      '<p class="fine">' + added + ' lb ÷ ' + charge + ' lb × 100 = ' + fmt(rate) + '%</p>' + verdict(rate, type) + chargeNote(charge);
  }

  function chargeNote(charge) {
    if (charge < 50) return '<p class="notice">Section 608 leak repair (40 CFR §82.157) applies to appliances with a full charge of 50 lb or more of a Class I or Class II refrigerant or a blend containing one. The AIM Act rule (40 CFR §84.106) applies to certain appliances with 15 lb or more.</p>';
    return "";
  }

  ["a-added", "a-charge", "a-days"].forEach(function (id) { $(id).addEventListener("input", annualizing); });
  $("a-type").addEventListener("change", annualizing);
  ["r-added", "r-charge"].forEach(function (id) { $(id).addEventListener("input", rolling); });
  $("r-type").addEventListener("change", rolling);
  $("a-form").addEventListener("submit", function (e) { e.preventDefault(); annualizing(); });
  $("r-form").addEventListener("submit", function (e) { e.preventDefault(); rolling(); });
  annualizing(); rolling();
})();
