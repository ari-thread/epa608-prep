#!/usr/bin/env python3
"""Build the refrigerant PT chart pages, tools pages, and calculator data for 608fieldprep.com.

Inputs:  tools/pt_data_5f.json (from tools/gen_pt.py, CoolProp)
Outputs: pt-chart/*.html, tools/*.html, tools/pt-data.js
Run from the repository root:  python3 tools/build_pages.py
"""
import json, html
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://608fieldprep.com"
DATA = json.loads((ROOT / "tools" / "pt_data_5f.json").read_text())
CPV = DATA["coolprop_version"]
E = html.escape

# GWP components, 100-year. AR4 = IPCC AR4 WG1 Table 2.14; AR5 = IPCC AR5 WG1 Table 8.A.1.
# HFOs are not listed in AR4; EPA 40 CFR 84.64(b) assigns HFO-1234yf and HFO-1234ze(E) a GWP of 1.
AR4 = {"R32": 675, "R125": 3500, "R134a": 1430, "R143a": 4470, "R22": 1810}
AR5 = {"R32": 677, "R125": 3170, "R134a": 1300, "R143a": 4800, "R22": 1760, "R1234yf": 1, "R1234ze(E)": 1}

REFS = [
 dict(slug="r-410a", name="R-410A", kind="near", safety="A1", comps={"R32": .5, "R125": .5},
      comp="R-32 / R-125 (50 / 50)", chem="HFC blend",
      use="R-410A is the high-pressure HFC blend used in most residential and light-commercial air conditioners and heat pumps installed from the 2000s through 2024. New equipment is moving to A2L refrigerants such as R-454B and R-32, but existing R-410A systems can still be serviced with R-410A."),
 dict(slug="r-22", name="R-22", kind="pure", safety="A1", comps={"R22": 1},
      comp="Single-component HCFC", chem="HCFC",
      use="R-22 is an ozone-depleting HCFC found in older air conditioners and refrigeration systems. It can no longer be produced or imported in the U.S., so servicing relies on recovered, recycled, or reclaimed R-22."),
 dict(slug="r-134a", name="R-134a", kind="pure", safety="A1", comps={"R134a": 1},
      comp="Single-component HFC", chem="HFC",
      use="R-134a is a medium-pressure HFC used in vehicle air conditioning, refrigerators, and some chillers. It is the most common MVAC refrigerant covered by EPA Section 609 before R-1234yf."),
 dict(slug="r-32", name="R-32", kind="pure", safety="A2L", comps={"R32": 1},
      comp="Single-component HFC", chem="HFC",
      use="R-32 is a mildly flammable (A2L) HFC used in new air conditioners and heat pumps. Because it is a single-component refrigerant, it has no temperature glide."),
 dict(slug="r-454b", name="R-454B", kind="zeo", safety="A2L", comps={"R32": .689, "R1234yf": .311},
      comp="R-32 / R-1234yf (68.9 / 31.1)", chem="HFC/HFO blend",
      use="R-454B is a mildly flammable (A2L) blend used in new residential and light-commercial air conditioners and heat pumps as a lower-GWP replacement for R-410A. It is not a drop-in for existing R-410A systems."),
 dict(slug="r-1234yf", name="R-1234yf", kind="pure", safety="A2L", comps={"R1234yf": 1},
      comp="Single-component HFO", chem="HFO",
      use="R-1234yf is the mildly flammable (A2L) HFO used in most new vehicle air-conditioning systems. Section 609 covers MVAC service, and R-1234yf equipment follows SAE J2843, J2851, or J3030."),
 dict(slug="r-404a", name="R-404A", kind="near", safety="A1", comps={"R125": .44, "R143a": .52, "R134a": .04},
      comp="R-125 / R-143a / R-134a (44 / 52 / 4)", chem="HFC blend",
      use="R-404A is a high-GWP HFC blend widely used in commercial refrigeration such as supermarket cases, walk-ins, and transport refrigeration."),
 dict(slug="r-407c", name="R-407C", kind="zeo", safety="A1", comps={"R32": .23, "R125": .25, "R134a": .52},
      comp="R-32 / R-125 / R-134a (23 / 25 / 52)", chem="HFC blend",
      use="R-407C is a zeotropic HFC blend used in air conditioning and heat pumps, with pressures fairly close to R-22 but a noticeable temperature glide."),
 dict(slug="r-290", name="R-290", kind="pure", safety="A3", comps={"R290": 1},
      comp="Propane (single-component hydrocarbon)", chem="Hydrocarbon",
      use="R-290 is propane, a higher-flammability (A3) hydrocarbon refrigerant used in self-contained commercial refrigeration and some other small equipment. Charge sizes are limited by safety standards."),
 dict(slug="r-744", name="R-744 (CO2)", kind="pure", safety="A1", comps={"R744": 1},
      comp="Carbon dioxide (single-component)", chem="Natural refrigerant",
      use="R-744 is carbon dioxide, used in supermarket refrigeration and some heat pumps and vehicle systems. It runs at much higher pressures than HFC refrigerants, and its critical temperature is only about 87.8 °F (31.0 °C)."),
 dict(slug="r-448a", name="R-448A", kind="zeo", safety="A1", comps={"R32": .26, "R125": .26, "R1234yf": .20, "R134a": .21, "R1234ze(E)": .07},
      comp="R-32 / R-125 / R-1234yf / R-134a / R-1234ze(E) (26 / 26 / 20 / 21 / 7)", chem="HFC/HFO blend",
      use="R-448A (sold as Opteon XP40) is a lower-GWP zeotropic blend used in commercial refrigeration, often as a replacement for R-404A in suitable equipment."),
 dict(slug="r-449a", name="R-449A", kind="zeo", safety="A1", comps={"R32": .243, "R125": .247, "R1234yf": .253, "R134a": .257},
      comp="R-32 / R-125 / R-1234yf / R-134a (24.3 / 24.7 / 25.3 / 25.7)", chem="HFC/HFO blend",
      use="R-449A (sold as Opteon XP40) is a lower-GWP zeotropic blend used in commercial refrigeration, often as a replacement for R-404A in suitable equipment."),
 dict(slug="r-513a", name="R-513A", kind="azeo", safety="A1", comps={"R1234yf": .56, "R134a": .44},
      comp="R-1234yf / R-134a (56 / 44)", chem="HFC/HFO blend",
      use="R-513A (sold as Opteon XP10) is an azeotropic HFC/HFO blend used as a lower-GWP alternative to R-134a in chillers and refrigeration."),
]
for r in REFS:
    if r["slug"] == "r-449a":
        r["use"] = "R-449A (sold as Opteon XP40) is a lower-GWP zeotropic blend used in commercial refrigeration, often as a replacement for R-404A in suitable equipment."
    if r["slug"] == "r-448a":
        r["use"] = "R-448A (sold as Solstice N40) is a lower-GWP zeotropic blend used in commercial refrigeration, often as a replacement for R-404A in suitable equipment."

BLEND = {"near", "zeo", "azeo"}

def gwp(ref, table, hfo_default):
    total = 0.0
    for c, w in ref["comps"].items():
        if c == "R744":
            v = 1
        elif c == "R290":
            v = None
        else:
            v = table.get(c, hfo_default if c.startswith("R1234") else None)
        if v is None:
            return None
        total += w * v
    return total

def fmt_gwp(v):
    if v is None:
        return None
    return f"{round(v):,}"

def gwp_strings(ref):
    s = ref["slug"]
    if s == "r-290":
        return ("Not listed", "Not listed", "3.3")
    if s == "r-744":
        return ("1", "1", "1")
    if s == "r-1234yf":
        return ("Not listed in AR4", "&lt;1", "1")
    a4 = gwp(ref, AR4, 1)  # HFO component counted as 1 per 40 CFR 84.64(b)
    a5 = gwp(ref, AR5, None)
    return (fmt_gwp(a4), fmt_gwp(a5), None)

def rows_for(slug):
    return DATA["refrigerants"][slug]["rows"]

def is_blend(ref):
    return ref["kind"] in BLEND

def glide_at(ref, t=40):
    """Temperature glide estimate: bubble temperature minus dew temperature at the dew pressure at t."""
    return None

def fmt_p(p):
    if p < 0:
        inhg = -p / 0.4911540775
        return f'{p:.1f} <span class="vac">({inhg:.1f} in Hg vac)</span>'
    return f"{p:.1f}"

def head(title, desc, canon, prefix, ld, extra=""):
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<meta name="robots" content="index, follow">
<meta name="theme-color" content="#101214">
<meta property="og:type" content="article">
<meta property="og:title" content="{E(title)}">
<meta property="og:description" content="{E(desc)}">
<meta property="og:site_name" content="608 Field Prep">
<link rel="icon" href="{prefix}favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="{prefix}styles.css">
<link rel="stylesheet" href="{prefix}pt.css">
<script type="application/ld+json">
{json.dumps(ld, ensure_ascii=False, indent=1)}
</script>
<link rel="canonical" href="{canon}"><meta property="og:url" content="{canon}">
{extra}</head>
<body>
<header class="topbar"><div class="top-inner" style="padding-bottom:10px"><a class="brand" href="{prefix}index.html"><span class="brand-mark">608</span><span>FIELD PREP</span></a><a class="btn small" href="{prefix}pt-chart/">PT charts</a> <a class="btn small" href="{prefix}609/">EPA 609 prep</a></div></header>
"""

FOOT = """<footer class="footer"><p>Independent study material. Not affiliated with or endorsed by the U.S. EPA or ESCO Institute. Chart values are calculated reference data, not a substitute for the equipment or refrigerant manufacturer's data.</p></footer>
</body>
</html>
"""

def faq_html(faqs):
    out = ['<section class="faq"><h2>Frequently asked questions</h2>']
    for q, a in faqs:
        out.append(f"<details><summary>{E(q)}</summary><p>{a}</p></details>")
    out.append("</section>")
    return "\n".join(out)

def faq_ld(faqs):
    import re
    return {"@type": "FAQPage", "mainEntity": [
        {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": re.sub("<[^>]+>", "", a)}} for q, a in faqs]}

CHEAT_PROMO = """<aside class="promo-soft"><p><strong>Studying for 608 or 609?</strong> The <a href="{p}cheat-sheet/">608 &amp; 609 Cheat Sheet</a> is a printable 2-page PDF with recovery levels, leak-rate thresholds, cylinder rules, and A2L and R-1234yf notes, for $5. The free <a href="{p}index.html#reference">cheat sheet in the app</a> covers the 608 tables too.</p></aside>"""

def other_links(prefix, current=None):
    items = []
    for r in REFS:
        if r["slug"] == current:
            continue
        items.append(f'<li><a href="{prefix}pt-chart/{r["slug"]}">{E(r["name"])} PT chart</a></li>')
    return "<ul class=\"chart-links\">" + "".join(items) + "</ul>"

def kind_text(ref):
    k = ref["kind"]
    if k == "pure":
        return "single-component refrigerant"
    if k == "azeo":
        return "azeotropic blend"
    if k == "near":
        return "near-azeotropic blend"
    return "zeotropic blend"

def chart_page(ref):
    slug, name = ref["slug"], ref["name"]
    rows = rows_for(slug)
    blend = is_blend(ref)
    canon = f"{SITE}/pt-chart/{slug}"
    prefix = "../"
    a4, a5, epa = gwp_strings(ref)
    first, last = rows[0][0], rows[-1][0]
    title = f"{name} Pressure Temperature Chart (PT Chart) in psig | 608 Field Prep"
    desc = f"{name} pressure-temperature chart from {first} °F to {last} °F in 5 °F steps, in psig, with a °C column" + (", bubble (liquid) and dew (vapor) pressures" if blend else "") + f". ASHRAE safety class {ref['safety']} and GWP."

    # table
    if blend:
        thead = '<tr><th scope="col">Temp (°F)</th><th scope="col">Temp (°C)</th><th scope="col">Liquid / bubble<span class="u"> (psig)</span></th><th scope="col">Vapor / dew<span class="u"> (psig)</span></th></tr>'
    else:
        thead = '<tr><th scope="col">Temp (°F)</th><th scope="col">Temp (°C)</th><th scope="col">Saturation pressure (psig)</th></tr>'
    body = []
    for t, c, b, d in rows:
        cls = ' class="hi"' if t in (0, 40, 70, 100) else ""
        if blend:
            body.append(f'<tr{cls}><th scope="row">{t}</th><td>{c:.1f}</td><td>{fmt_p(b)}</td><td>{fmt_p(d)}</td></tr>')
        else:
            body.append(f'<tr{cls}><th scope="row">{t}</th><td>{c:.1f}</td><td>{fmt_p(b)}</td></tr>')
    table = f'<div class="table-wrap"><table class="pt-table keep-table"><caption>{E(name)} saturation pressure vs. temperature</caption><thead>{thead}</thead><tbody>' + "".join(body) + "</tbody></table></div>"

    # key points
    def at(t):
        for r in rows:
            if r[0] == t:
                return r
        return None
    kp = []
    for t in (0, 40, 70, 100):
        r = at(t)
        if r:
            kp.append((t, r))

    notes = []
    missing = [t for t in range(first, last + 1, 5) if t not in [r[0] for r in rows]]
    if missing:
        notes.append("CoolProp could not solve saturation at " + ", ".join(f"{t} °F" for t in missing) + " for this blend, so those rows are left out rather than estimated.")
    if slug == "r-744":
        notes.append("The table stops at 85 °F because CO2's critical temperature is about 87.8 °F (31.0 °C). Above the critical point there is no distinct saturated liquid and vapor, so a saturation pressure is not defined.")
    if slug in ("r-448a", "r-449a"):
        notes.append("The table stops at 145 °F because CoolProp could not solve saturation for this mixture at 150 °F.")

    # glide
    glide_html = ""
    if blend:
        r40 = at(40)
        if ref["kind"] == "azeo":
            g = "R-513A is an azeotropic blend, so its bubble and dew pressures are almost the same and it behaves much like a single-component refrigerant."
        elif ref["kind"] == "near":
            g = f"{name} is a near-azeotropic blend: its bubble and dew pressures are very close, so the glide is small, but the two columns are still shown."
        else:
            g = f"{name} is a zeotropic blend, so its bubble and dew pressures differ at the same temperature."
        glide_html = f"""<section><h2>Bubble, dew, and temperature glide</h2>
<p>{g}</p>
<p><strong>Temperature glide</strong> means a blend does not boil or condense at one constant temperature when pressure stays constant. As the blend evaporates, the temperature rises from the bubble point to the dew point; as it condenses, the temperature falls from the dew point to the bubble point.</p>
<ul>
<li><strong>Liquid / bubble column:</strong> saturated liquid, where boiling starts. Use it for subcooling: subcooling = bubble temperature − liquid line temperature.</li>
<li><strong>Vapor / dew column:</strong> saturated vapor, where condensation starts. Use it for superheat: superheat = vapor line temperature − dew temperature.</li>
</ul>
<p>At 40 °F, the bubble pressure of {E(name)} is {r40[2]:.1f} psig and the dew pressure is {r40[3]:.1f} psig. Withdraw zeotropic blends from the cylinder as liquid to keep the composition correct.</p></section>"""
    else:
        glide_html = f"""<section><h2>One saturation pressure</h2>
<p>{E(name)} is a {kind_text(ref)}. At a given temperature, saturated liquid and saturated vapor are at the same pressure, and it boils and condenses at a constant temperature when pressure stays constant. There is no temperature glide, so one pressure column is enough.</p></section>"""

    if blend:
        sh = "For superheat, convert the suction pressure to the dew (vapor) saturation temperature. For subcooling, convert the liquid-line pressure to the bubble (liquid) saturation temperature."
    else:
        sh = "Convert the measured pressure to the saturation temperature with this chart, then compare it with the measured line temperature."

    faqs = []
    r40 = at(40)
    if r40:
        if blend:
            faqs.append((f"What is the {name} pressure at 40 °F?", f"At 40 °F, {name} has a liquid (bubble) pressure of {r40[2]:.1f} psig and a vapor (dew) pressure of {r40[3]:.1f} psig."))
        else:
            faqs.append((f"What is the {name} pressure at 40 °F?", f"At 40 °F, the saturation pressure of {name} is {r40[2]:.1f} psig."))
    r70 = at(70)
    if r70 and not blend:
        faqs.append((f"What is the {name} pressure at 70 °F?", f"At 70 °F, the saturation pressure of {name} is {r70[2]:.1f} psig."))
    faqs.append((f"What is the safety class of {name}?", f"{name} has ASHRAE safety class {ref['safety']}."))
    if blend and ref["kind"] != "azeo":
        faqs.append((f"Does {name} have temperature glide?", f"Yes. {name} is a {kind_text(ref)}, so it has temperature glide. Use the dew (vapor) column for superheat and the bubble (liquid) column for subcooling."))
    elif blend:
        faqs.append((f"Does {name} have temperature glide?", f"{name} is an azeotropic blend, so its bubble and dew pressures are almost the same and it behaves much like a single-component refrigerant."))
    faqs.append(("Are these pressures gauge or absolute?", "The pressures in this chart are gauge pressures in psig, relative to standard atmospheric pressure. To get psia, add about 14.7."))

    gwp_rows = f'<tr><th scope="row">GWP, IPCC AR4 (100-year)</th><td>{a4}</td></tr><tr><th scope="row">GWP, IPCC AR5 (100-year)</th><td>{a5}</td></tr>'
    if epa:
        gwp_rows += f'<tr><th scope="row">GWP, EPA 40 CFR §84.64</th><td>{epa}</td></tr>'

    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "TechArticle", "headline": f"{name} pressure temperature chart", "description": desc,
         "mainEntityOfPage": canon, "url": canon, "datePublished": "2026-12-29", "dateModified": "2026-12-29", "inLanguage": "en",
         "author": {"@type": "Organization", "name": "608 Field Prep", "url": SITE + "/"},
         "publisher": {"@type": "Organization", "name": "608 Field Prep", "url": SITE + "/"}},
        faq_ld(faqs),
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "608 Field Prep", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": "Refrigerant PT charts", "item": SITE + "/pt-chart/"},
            {"@type": "ListItem", "position": 3, "name": f"{name} PT chart", "item": canon}]}]}

    h = head(title, desc, canon, prefix, ld)
    h += f"""<main class="guide">
<p class="kicker"><a href="./">Refrigerant PT charts</a></p>
<h1>{E(name)} pressure temperature chart</h1>
<p class="lede">Saturation pressure of {E(name)} in psig from {first} °F to {last} °F, in 5 °F steps, with the temperature in °C. Negative pressures are below atmospheric pressure and are also shown as inches of mercury vacuum.</p>
<div class="actions"><a class="btn primary" href="../tools/superheat-subcooling">Superheat &amp; subcooling calculator</a> <a class="btn" href="../index.html">EPA 608 prep</a> <a class="btn" href="../609/">EPA 609 prep</a></div>
<section><h2>{E(name)} at a glance</h2>
<div class="table-wrap"><table class="glance"><tbody>
<tr><th scope="row">Refrigerant</th><td>{E(name)}</td></tr>
<tr><th scope="row">Type</th><td>{E(ref["chem"])}, {kind_text(ref)}</td></tr>
<tr><th scope="row">Composition</th><td>{E(ref["comp"])}</td></tr>
<tr><th scope="row">ASHRAE 34 safety class</th><td>{ref["safety"]}</td></tr>
{gwp_rows}
</tbody></table></div>
<p>{E(ref["use"])}</p></section>
<section><h2>{E(name)} PT chart</h2>
{table}
<p class="fine">Pressures are gauge pressures (psig) at standard atmospheric pressure (14.696 psia). Values are rounded to 0.1 psi. Calculated with CoolProp {CPV}.</p>
{"".join(f'<p class="notice">{E(n)}</p>' for n in notes)}
</section>
{glide_html}
<section><h2>How techs use this chart</h2>
<ul>
<li><strong>Superheat:</strong> measure suction pressure and suction line temperature. Find the saturation temperature for that pressure, then subtract it from the line temperature. {sh}</li>
<li><strong>Subcooling:</strong> measure liquid-line pressure and liquid line temperature. Subtract the line temperature from the saturation temperature.</li>
<li><strong>Checking charge and diagnosing:</strong> compare measured superheat and subcooling with the equipment manufacturer's targets. Targets vary by equipment, metering device, and conditions.</li>
<li><strong>Standing pressure checks:</strong> with the system off and temperatures equalized, compare the pressure with the saturation pressure for the ambient temperature.</li>
<li><strong>Recovery:</strong> pressure readings help track recovery, but the required recovery levels are set by <a href="../epa-608-evacuation-requirements.html">EPA's evacuation table</a>.</li>
</ul>
<p>The <a href="../tools/superheat-subcooling">superheat and subcooling calculator</a> does the chart lookup for you, and the <a href="../refrigerant-pressure-temperature.html">pressure-temperature basics guide</a> explains psig, psia, and vacuum units.</p></section>
{faq_html(faqs)}
{CHEAT_PROMO.format(p=prefix)}
<section><h2>Other refrigerant PT charts</h2>
{other_links(prefix, slug)}
<p><a href="./">All refrigerant PT charts</a></p></section>
<section><h2>Study for EPA certification</h2>
<ul><li><a href="../index.html">608 Field Prep: EPA 608 study app</a></li><li><a href="../609/">609 Field Prep: EPA 609 MVAC study app</a></li><li><a href="../epa-608-practice-test.html">Free EPA 608 practice test with answers</a></li><li><a href="../tools/leak-rate">EPA leak-rate calculator</a></li></ul></section>
<section><h2>Sources and method</h2>
<ul>
<li>Saturation pressures were calculated with <a href="https://coolprop.org/" rel="noopener">CoolProp</a> {CPV}, an open-source thermodynamic property library based on published equations of state. Predefined fluids were used where CoolProp has them; R-448A, R-449A, R-454B, and R-513A were modeled as mixtures of their components at ASHRAE 34 nominal mass fractions.</li>
<li>Safety classes are ASHRAE Standard 34 classifications, as printed on Chemours Opteon pressure-temperature guides.</li>
<li>GWP values are 100-year values. AR4 values are from IPCC AR4 Working Group I, Table 2.14; AR5 values are from IPCC AR5 Working Group I, Table 8.A.1. Blend GWPs are the mass-weighted sum of the component GWPs. AR4 does not list HFO-1234yf or HFO-1234ze(E); for AR4 blend values those components are counted as 1, the value EPA assigns in <a href="https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-84#84.64" rel="noopener">40 CFR §84.64(b)</a>. AR5 lists them as less than 1, and they are counted as 1, so blend AR5 values may be slightly high. Propane is not listed in those IPCC tables; the EPA value is shown instead.</li>
<li>Spot checks against Chemours pressure-temperature guides and a published R-744 chart are summarized on the <a href="./">PT chart index</a>.</li>
</ul>
<p class="muted">Always follow the equipment and refrigerant manufacturer's data and instructions.</p></section>
</main>
"""
    return h + FOOT

def index_page():
    canon = SITE + "/pt-chart/"
    prefix = "../"
    title = "Refrigerant PT Charts: Pressure Temperature Charts for 13 Refrigerants | 608 Field Prep"
    desc = "Free refrigerant pressure-temperature (PT) charts in psig for R-410A, R-22, R-134a, R-32, R-454B, R-1234yf, R-404A, R-407C, R-290, R-744, R-448A, R-449A, and R-513A, with safety class and GWP."
    rows = []
    for ref in REFS:
        rr = rows_for(ref["slug"])
        r40 = next((r for r in rr if r[0] == 40), None)
        p40 = f"{r40[3]:.1f}" if is_blend(ref) else f"{r40[2]:.1f}"
        a4, a5, epa = gwp_strings(ref)
        rows.append(f'<tr><th scope="row"><a href="./{ref["slug"]}">{E(ref["name"])}</a></th><td>{kind_text(ref)}</td><td>{ref["safety"]}</td><td>{a4}</td><td>{a5}</td><td>{p40}</td></tr>')
    faqs = [
        ("What is a refrigerant PT chart?", "A pressure-temperature (PT) chart lists a refrigerant's saturation pressure at each temperature. It is used to find the saturation temperature for a measured pressure when calculating superheat and subcooling."),
        ("Why do some charts have two pressure columns?", "Zeotropic and near-azeotropic blends have temperature glide, so at one temperature the saturated liquid (bubble) pressure and saturated vapor (dew) pressure differ. Use the dew column for superheat and the bubble column for subcooling."),
        ("Are these pressures gauge or absolute?", "The pressures in these charts are gauge pressures in psig, relative to standard atmospheric pressure. To get psia, add about 14.7."),
    ]
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "CollectionPage", "name": "Refrigerant PT charts", "description": desc, "url": canon,
         "publisher": {"@type": "Organization", "name": "608 Field Prep", "url": SITE + "/"}},
        faq_ld(faqs),
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "608 Field Prep", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": "Refrigerant PT charts", "item": canon}]}]}
    h = head(title, desc, canon, prefix, ld)
    h += f"""<main class="guide">
<p class="kicker">Free reference</p>
<h1>Refrigerant pressure-temperature charts</h1>
<p class="lede">Fast, mobile-friendly PT charts for 13 common refrigerants, from −40 °F to 150 °F in 5 °F steps. Pressures are in psig. Blends show separate liquid (bubble) and vapor (dew) columns.</p>
<div class="actions"><a class="btn primary" href="../tools/superheat-subcooling">Superheat &amp; subcooling calculator</a> <a class="btn" href="../refrigerant-pressure-temperature.html">How to read a PT chart</a></div>
<section><h2>Choose a refrigerant</h2>
<div class="table-wrap"><table class="keep-table idx-table"><caption>Refrigerants covered</caption><thead><tr><th scope="col">Chart</th><th scope="col">Type</th><th scope="col">Safety class</th><th scope="col">GWP (AR4)</th><th scope="col">GWP (AR5)</th><th scope="col">psig at 40 °F</th></tr></thead><tbody>
{"".join(rows)}
</tbody></table></div>
<p class="fine">For blends, the pressure at 40 °F is the vapor (dew) pressure. R-290 (propane) GWP: 3.3 per EPA 40 CFR §84.64.</p></section>
<section><h2>Free calculators</h2>
<ul><li><a href="../tools/superheat-subcooling">Superheat and subcooling calculator</a>: pick a refrigerant, enter pressure and line temperature.</li><li><a href="../tools/leak-rate">EPA leak-rate calculator</a>: annualizing and rolling-average leak rates with the 10%, 20%, and 30% thresholds in 40 CFR §82.157.</li></ul></section>
<section><h2>Accuracy checks</h2>
<p>Values were calculated with CoolProp {CPV} and spot-checked against published charts. Sources: the Chemours Opteon Pressure-Temperature Guide for A/C (2026) for R-410A, R-454B, R-407C, R-22, and R-32; the Chemours Opteon Pressure-Temperature Guide for Refrigeration (2026) for R-448A, R-449A, R-134a, R-513A, R-1234yf, and R-404A; and a published R-744 chart from Hudson Technologies. Differences below are on an absolute-pressure basis.</p>
<ul>
<li>R-22, R-32, R-410A, R-134a, R-1234yf, R-513A, and R-744 matched the published values within 0.6% at every checked point.</li>
<li>For blends, the Chemours guides print the saturated vapor (dew) value at lower temperatures and switch to bold saturated liquid (bubble) values from about 52 °F upward. Dew pressures for R-407C, R-404A, R-454B, R-448A, and R-449A matched within about 1.3%.</li>
<li>Bubble (liquid) pressures for R-407C and R-404A matched within about 0.1%. Bubble pressures for R-454B, R-448A, and R-449A, which CoolProp models as mixtures rather than predefined fluids, were about 0.2% to 0.9% higher than the Chemours values.</li>
<li>R-290 was not checked against a manufacturer chart.</li>
</ul></p></section>
{faq_html(faqs)}
{CHEAT_PROMO.format(p=prefix)}
<section><h2>Study for EPA certification</h2>
<ul><li><a href="../index.html">608 Field Prep: EPA 608 study app</a></li><li><a href="../609/">609 Field Prep: EPA 609 MVAC study app</a></li><li><a href="../refrigerant-pressure-temperature.html">Refrigerant pressure-temperature basics</a></li></ul></section>
</main>
"""
    return h + FOOT

if __name__ == "__main__":
    out = ROOT / "pt-chart"
    out.mkdir(exist_ok=True)
    for ref in REFS:
        (out / f"{ref['slug']}.html").write_text(chart_page(ref))
    (out / "index.html").write_text(index_page())
    print("wrote", len(REFS) + 1, "pt-chart pages")
