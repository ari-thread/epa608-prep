#!/usr/bin/env python3
"""Generate refrigerant saturation PT tables with CoolProp.

Pressures are gauge pressures (psig) relative to standard atmosphere (101325 Pa).
Zeotropic blends: Q=0 is the bubble point (saturated liquid), Q=1 the dew point (saturated vapor).
Blend compositions are ASHRAE 34 nominal mass fractions, converted to mole fractions for CoolProp.
"""
import json, sys
from CoolProp.CoolProp import PropsSI
import CoolProp

ATM = 101325.0
PSI = 6894.757293168

# ASHRAE 34 nominal compositions, mass fractions
BLENDS = {
    "R448A": {"R32": 0.26, "R125": 0.26, "R1234yf": 0.20, "R134a": 0.21, "R1234ze(E)": 0.07},
    "R449A": {"R32": 0.243, "R125": 0.247, "R1234yf": 0.253, "R134a": 0.257},
    "R454B": {"R32": 0.689, "R1234yf": 0.311},
    "R513A": {"R1234yf": 0.56, "R134a": 0.44},
}

def molar_mass(f):
    return PropsSI("M", f)

def mix_string(comp):
    moles = {k: w / molar_mass(k) for k, w in comp.items()}
    tot = sum(moles.values())
    return "&".join(f"{k}[{v / tot:.8f}]" for k, v in moles.items())

FLUIDS = {
    "r-410a": "R410A", "r-22": "R22", "r-134a": "R134a", "r-32": "R32",
    "r-454b": None, "r-1234yf": "R1234yf", "r-404a": "R404A", "r-407c": "R407C",
    "r-290": "n-Propane", "r-744": "CarbonDioxide", "r-448a": None, "r-449a": None, "r-513a": None,
}
for k in list(FLUIDS):
    if FLUIDS[k] is None:
        FLUIDS[k] = mix_string(BLENDS[k.upper().replace("-", "")])

def F2K(f):
    return (f - 32.0) / 1.8 + 273.15

def psig(pa):
    return (pa - ATM) / PSI

def sat(fluid, tf, q):
    return psig(PropsSI("P", "T", F2K(tf), "Q", q, fluid))

def table(slug):
    fluid = FLUIDS[slug]
    tc = PropsSI("Tcrit", fluid) * 1.8 - 459.67
    rows = []
    t = -40
    while t <= 150:
        if t < tc - 0.5:
            try:
                b = sat(fluid, t, 0)
                d = sat(fluid, t, 1)
            except Exception:
                t += 5
                continue  # CoolProp cannot solve saturation this close to the mixture critical region
            rows.append([t, round((t - 32) / 1.8, 1), round(b, 1), round(d, 1)])
        t += 5
    return {"slug": slug, "coolprop": fluid, "tcrit_f": round(tc, 1), "rows": rows}

if __name__ == "__main__":
    out = {"coolprop_version": CoolProp.__version__, "refrigerants": {}}
    for slug in FLUIDS:
        out["refrigerants"][slug] = table(slug)
        r = out["refrigerants"][slug]
        print(slug, FLUIDS[slug], "Tc", r["tcrit_f"], "rows", len(r["rows"]), file=sys.stderr)
    json.dump(out, open(sys.argv[1] if len(sys.argv) > 1 else "pt_data.json", "w"), indent=1)
