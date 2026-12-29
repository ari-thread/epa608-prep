#!/usr/bin/env python3
"""Build /tools/ pages (superheat & subcooling calculator, EPA leak-rate calculator)."""
import json, html
from pathlib import Path
import sys
sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_pages import head, FOOT, faq_html, faq_ld, CHEAT_PROMO, SITE, REFS, E

ROOT = Path(__file__).resolve().parent.parent

def tools_index():
    canon = SITE + "/tools/"
    title = "Free HVAC Calculators: Superheat, Subcooling, and EPA Leak Rate | 608 Field Prep"
    desc = "Free HVAC calculators: superheat and subcooling for 13 refrigerants, and an EPA leak-rate calculator using the annualizing and rolling average methods in 40 CFR 82.152."
    ld = {"@context": "https://schema.org", "@type": "CollectionPage", "name": "Free HVAC calculators", "description": desc, "url": canon}
    h = head(title, desc, canon, "../", ld)
    h += """<main class="guide">
<p class="kicker">Free tools</p>
<h1>Free HVAC calculators</h1>
<p class="lede">Two calculators that run in your browser. Nothing you enter is sent anywhere.</p>
<section><h2><a href="./superheat-subcooling">Superheat and subcooling calculator</a></h2>
<p>Pick a refrigerant, enter the pressure and line temperature, and get the saturation temperature and the superheat or subcooling. Uses the same CoolProp data as the <a href="../pt-chart/">PT charts</a>, with dew point for blend superheat and bubble point for blend subcooling.</p></section>
<section><h2><a href="./leak-rate">EPA leak-rate calculator</a></h2>
<p>Calculate the annualizing or rolling average leak rate and compare it with the 30%, 20%, and 10% thresholds in 40 CFR §82.157.</p></section>
<section><h2>PT charts</h2><p>See the <a href="../pt-chart/">refrigerant pressure-temperature charts</a>.</p></section>
""" + CHEAT_PROMO.format(p="../") + "\n</main>\n"
    return h + FOOT

def sh_page():
    canon = SITE + "/tools/superheat-subcooling"
    title = "Superheat and Subcooling Calculator for 13 Refrigerants | 608 Field Prep"
    desc = "Free superheat and subcooling calculator: choose a refrigerant, enter pressure and line temperature, and get saturation temperature, superheat, or subcooling. Blends use dew point for superheat and bubble point for subcooling."
    faqs = [
        ("How is superheat calculated?", "Superheat = suction line temperature − saturation temperature at the suction pressure. For a zeotropic blend, the saturation temperature is the dew point."),
        ("How is subcooling calculated?", "Subcooling = saturation temperature at the liquid-line pressure − liquid line temperature. For a zeotropic blend, the saturation temperature is the bubble point."),
        ("Which refrigerants does this calculator support?", "It supports " + ", ".join(r["name"] for r in REFS) + "."),
    ]
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "WebApplication", "name": "Superheat and subcooling calculator", "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "url": canon, "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}},
        faq_ld(faqs),
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "608 Field Prep", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": "Tools", "item": SITE + "/tools/"},
            {"@type": "ListItem", "position": 3, "name": "Superheat and subcooling calculator", "item": canon}]}]}
    h = head(title, desc, canon, "../", ld)
    links = " ".join(f'<a href="../pt-chart/{r["slug"]}">{E(r["name"])}</a>' for r in REFS)
    h += f"""<main class="guide">
<p class="kicker"><a href="./">Free tools</a></p>
<h1>Superheat and subcooling calculator</h1>
<p class="lede">Choose the refrigerant, enter the measured pressure and line temperature, and get the saturation temperature and the superheat or subcooling.</p>
<form id="calc-form" class="calc" novalidate>
<div class="calc-grid">
<label>Refrigerant<select id="ref"></select></label>
<label>Calculation<select id="mode"><option value="sh">Superheat</option><option value="sc">Subcooling</option></select></label>
<label>Pressure<input id="pressure" type="number" inputmode="decimal" step="any" placeholder="e.g. 118"></label>
<label>Pressure unit<select id="punit"><option value="psig">psig</option><option value="psia">psia</option><option value="bar">bar (absolute)</option><option value="kpa">kPa (absolute)</option></select></label>
<label>Line temperature<input id="temp" type="number" inputmode="decimal" step="any" placeholder="e.g. 50"></label>
<label>Temperature unit<select id="tunit"><option value="F">°F</option><option value="C">°C</option></select></label>
</div>
<noscript><p class="notice">This calculator needs JavaScript. You can use the <a href="../pt-chart/">PT charts</a> instead.</p></noscript>
</form>
<div id="result" class="calc-result" aria-live="polite"></div>
<p id="blend-note" class="notice" hidden>This is a blend. Superheat uses the dew point (saturated vapor) and subcooling uses the bubble point (saturated liquid).</p>
<section><h2>How it works</h2>
<ul>
<li><strong>Superheat</strong> = suction line temperature − saturation temperature at the suction pressure. For a zeotropic blend, the saturation temperature is the dew point.</li>
<li><strong>Subcooling</strong> = saturation temperature at the liquid-line pressure − liquid line temperature. For a zeotropic blend, the saturation temperature is the bubble point.</li>
</ul>
<p>The calculator looks up the saturation temperature in data calculated with CoolProp in 1 °F steps and interpolates between points. It supports {", ".join(E(r["name"]) for r in REFS)}. Target superheat and subcooling depend on the equipment, so compare results with the manufacturer's charging chart.</p>
<p>Supported refrigerants: {links}.</p></section>
{faq_html(faqs)}
<section><h2>Related</h2><ul><li><a href="../pt-chart/">Refrigerant PT charts</a></li><li><a href="../refrigerant-pressure-temperature.html">Refrigerant pressure-temperature basics</a></li><li><a href="./leak-rate">EPA leak-rate calculator</a></li><li><a href="../index.html">EPA 608 study app</a></li><li><a href="../609/">EPA 609 study app</a></li></ul></section>
</main>
<script src="./pt-data.js"></script>
<script src="./superheat-subcooling.js"></script>
"""
    return h + FOOT

def leak_page():
    canon = SITE + "/tools/leak-rate"
    title = "EPA Leak Rate Calculator: Annualizing and Rolling Average Methods | 608 Field Prep"
    desc = "Free EPA leak-rate calculator for 40 CFR 82.157. Calculate the annualizing or rolling average leak rate and compare it with the 30%, 20%, and 10% leak-rate thresholds."
    faqs = [
        ("How do you calculate the leak rate with the annualizing method?", "Divide the pounds of refrigerant added by the full charge, divide that by the days since refrigerant was last added divided by 365 (using at most 365 days), then multiply by 100."),
        ("How do you calculate the leak rate with the rolling average method?", "Add up the pounds of refrigerant added over the previous 365 days, divide by the full charge, and multiply by 100."),
        ("What are the EPA leak rate thresholds?", "Under 40 CFR §82.157, the thresholds are 30% for industrial process refrigeration, 20% for commercial refrigeration, and 10% for comfort cooling and other covered appliances."),
    ]
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "WebApplication", "name": "EPA leak-rate calculator", "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "url": canon, "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}},
        faq_ld(faqs),
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "608 Field Prep", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": "Tools", "item": SITE + "/tools/"},
            {"@type": "ListItem", "position": 3, "name": "EPA leak-rate calculator", "item": canon}]}]}
    h = head(title, desc, canon, "../", ld)
    typeopts = '<option value="commercial">Commercial refrigeration (20%)</option><option value="ipr">Industrial process refrigeration (30%)</option><option value="comfort">Comfort cooling or other covered appliance (10%)</option>'
    h += f"""<main class="guide">
<p class="kicker"><a href="./">Free tools</a></p>
<h1>EPA leak-rate calculator</h1>
<p class="lede">Calculate an appliance's leak rate with the annualizing method or the rolling average method, and compare it with the applicable threshold in 40 CFR §82.157.</p>
<section><h2>Annualizing method</h2>
<form id="a-form" class="calc" novalidate><div class="calc-grid">
<label>Refrigerant added to return to full charge (lb)<input id="a-added" type="number" inputmode="decimal" step="any" min="0"></label>
<label>Full charge (lb)<input id="a-charge" type="number" inputmode="decimal" step="any" min="0"></label>
<label>Days since refrigerant was last added<input id="a-days" type="number" inputmode="numeric" step="1" min="0"></label>
<label>Appliance type<select id="a-type">{typeopts}</select></label>
</div></form>
<div id="a-result" class="calc-result" aria-live="polite"></div>
<p><strong>Example:</strong> A commercial refrigeration appliance with a 200 lb full charge has 20 lb added 100 days after refrigerant was last added. (20 ÷ 200) ÷ (100 ÷ 365) × 100 = 36.5%, which is above the 20% threshold.</p>
</section>
<section><h2>Rolling average method</h2>
<form id="r-form" class="calc" novalidate><div class="calc-grid">
<label>Refrigerant added over the previous 365 days (lb)<input id="r-added" type="number" inputmode="decimal" step="any" min="0"></label>
<label>Full charge (lb)<input id="r-charge" type="number" inputmode="decimal" step="any" min="0"></label>
<label>Appliance type<select id="r-type">{typeopts}</select></label>
</div></form>
<div id="r-result" class="calc-result" aria-live="polite"></div>
<p><strong>Example:</strong> A comfort cooling appliance with a 100 lb full charge had 6 lb and 5 lb added during the previous 365 days. (6 + 5) ÷ 100 × 100 = 11%, which is above the 10% threshold.</p>
</section>
<noscript><p class="notice">The calculators need JavaScript. The formulas below let you calculate by hand.</p></noscript>
<section><h2>The formulas</h2>
<p>The definitions in 40 CFR §82.152 describe both methods.</p>
<ul>
<li><strong>Annualizing method:</strong> leak rate (%) = (pounds added ÷ full charge) ÷ (days since refrigerant was last added ÷ 365) × 100. Use the shorter of the days since the last addition or 365 days.</li>
<li><strong>Rolling average method:</strong> leak rate (%) = pounds added over the previous 365 days ÷ full charge × 100. If less than a year has passed since the last successful follow-up verification test showing all identified leaks were repaired, use that shorter period.</li>
</ul></section>
<section><h2>Leak-rate thresholds</h2>
<div class="table-wrap"><table><caption>40 CFR §82.157(c)(2)</caption><thead><tr><th scope="col">Appliance category</th><th scope="col">Threshold</th></tr></thead><tbody>
<tr><th scope="row">Industrial process refrigeration</th><td>30%</td></tr>
<tr><th scope="row">Commercial refrigeration</th><td>20%</td></tr>
<tr><th scope="row">Comfort cooling and other covered appliances</th><td>10%</td></tr>
</tbody></table></div>
<p>Section 608 leak repair applies to appliances with a full charge of 50 lb or more of a Class I or Class II ozone-depleting refrigerant, or a blend containing one. It does not apply to appliances containing only substitute refrigerants such as HFCs. The owner or operator must calculate the leak rate every time refrigerant is added, unless the addition immediately follows a retrofit or installation of a new appliance, or qualifies as a seasonal variance (40 CFR §82.157(b)).</p>
<p>The separate AIM Act rule, 40 CFR §84.106, uses the same 30%, 20%, and 10% thresholds for covered appliances with 15 lb or more of HFCs and substitutes with a GWP above 53, starting January 1, 2026. Read more in the <a href="../epa-608-leak-repair.html">EPA 608 leak repair guide</a>.</p>
<p class="notice">This calculator is a study and reference aid. It does not determine compliance. Check the current regulation text and keep the required records.</p></section>
{faq_html(faqs)}
<section><h2>Related</h2><ul><li><a href="../epa-608-leak-repair.html">EPA 608 leak repair requirements</a></li><li><a href="./superheat-subcooling">Superheat and subcooling calculator</a></li><li><a href="../index.html">EPA 608 study app</a></li></ul></section>
<section><h2>Sources</h2><ul>
<li><a href="https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-82/subpart-F/section-82.152" rel="noopener">40 CFR §82.152</a> (definitions of the annualizing and rolling average methods)</li>
<li><a href="https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-82/subpart-F/section-82.157" rel="noopener">40 CFR §82.157</a> (appliance maintenance and leak repair)</li>
<li><a href="https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-84/subpart-C/section-84.106" rel="noopener">40 CFR §84.106</a> (AIM Act leak repair)</li>
</ul></section>
</main>
<script src="./leak-rate.js"></script>
"""
    return h + FOOT

if __name__ == "__main__":
    out = ROOT / "tools"
    (out / "index.html").write_text(tools_index())
    (out / "superheat-subcooling.html").write_text(sh_page())
    (out / "leak-rate.html").write_text(leak_page())
    print("wrote tools pages")
