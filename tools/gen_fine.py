#!/usr/bin/env python3
"""Generate 1 °F saturation tables for the client-side superheat/subcooling calculator.
Writes tools/pt-data.js. Uses the same CoolProp fluids/mixtures as tools/gen_pt.py."""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import gen_pt

ORDER = ["r-410a", "r-22", "r-134a", "r-32", "r-454b", "r-1234yf", "r-404a", "r-407c", "r-290", "r-744", "r-448a", "r-449a", "r-513a"]
NAMES = {"r-410a": "R-410A", "r-22": "R-22", "r-134a": "R-134a", "r-32": "R-32", "r-454b": "R-454B", "r-1234yf": "R-1234yf", "r-404a": "R-404A", "r-407c": "R-407C", "r-290": "R-290 (propane)", "r-744": "R-744 (CO2)", "r-448a": "R-448A", "r-449a": "R-449A", "r-513a": "R-513A"}
BLENDS = {"r-410a", "r-454b", "r-404a", "r-407c", "r-448a", "r-449a", "r-513a"}

out = {}
for slug in ORDER:
    fluid = gen_pt.FLUIDS[slug]
    tc = gen_pt.PropsSI("Tcrit", fluid) * 1.8 - 459.67
    temps, bub, dew = [], [], []
    t = -40
    while t <= 150 and t < tc - 0.3:
        try:
            b = gen_pt.sat(fluid, t, 0)
            d = gen_pt.sat(fluid, t, 1)
        except Exception:
            t += 1
            continue
        temps.append(t); bub.append(round(b, 2)); dew.append(round(d, 2))
        t += 1
    out[slug] = {"name": NAMES[slug], "blend": slug in BLENDS, "t": temps, "bubble": bub, "dew": dew}
    print(slug, len(temps), temps[0], temps[-1], file=sys.stderr)

js = "/* Saturation data generated with CoolProp " + __import__("CoolProp").__version__ + " by tools/gen_fine.py. Pressures in psig, temperatures in °F, 1 °F steps. */\nwindow.PT_DATA = " + json.dumps(out, separators=(",", ":")) + ";\n"
(Path(__file__).resolve().parent / "pt-data.js").write_text(js)
