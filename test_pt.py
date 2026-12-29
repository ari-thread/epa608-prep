#!/usr/bin/env python3
"""Sanity checks for refrigerant PT chart data and pages. Run: python3 test_pt.py"""
import json
import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent
ATM = 14.6959
INHG = 0.4911540775
SLUGS = "r-410a r-22 r-134a r-32 r-454b r-1234yf r-404a r-407c r-290 r-744 r-448a r-449a r-513a".split()

FIVE = json.loads((ROOT / "tools" / "pt_data_5f.json").read_text())["refrigerants"]

def fine():
    out = subprocess.run(
        ["node", "-e", "global.window={};require('./tools/pt-data.js');console.log(JSON.stringify(window.PT_DATA))"],
        cwd=ROOT, text=True, capture_output=True, check=True)
    return json.loads(out.stdout)

FINE = fine()

def row5(slug, t):
    for r in FIVE[slug]["rows"]:
        if r[0] == t:
            return r
    raise AssertionError(f"{slug} has no {t} F row")

# Published manufacturer chart values, psig unless vacuum=True (then inches Hg vacuum).
# Chemours guides print dew (vapor) values at low temperatures and bold bubble (liquid) values from about 52 F.
# (slug, temp F, chart value, vacuum, column)
PUBLISHED = [
    ("r-410a", -40, 10.7, False, "dew"), ("r-410a", 0, 48.2, False, "dew"), ("r-410a", 40, 118.4, False, "dew"),
    ("r-410a", 70, 201.8, False, "bubble"), ("r-410a", 100, 318.5, False, "bubble"), ("r-410a", 150, 613.9, False, "bubble"),
    ("r-454b", -40, 8.4, False, "dew"), ("r-454b", 40, 107.0, False, "dew"), ("r-454b", 100, 300.8, False, "bubble"),
    ("r-454b", 150, 576.8, False, "bubble"),
    ("r-407c", -40, 4.6, True, "dew"), ("r-407c", 40, 63.2, False, "dew"), ("r-407c", 100, 225.5, False, "bubble"),
    ("r-407c", 150, 437.5, False, "bubble"),
    ("r-32", -40, 11.0, False, "dew"), ("r-32", 40, 121.0, False, "dew"), ("r-32", 100, 325.7, False, "bubble"),
    ("r-32", 150, 628.8, False, "bubble"),
    ("r-22", -40, 0.6, False, "dew"), ("r-22", 0, 24.0, False, "dew"), ("r-22", 40, 68.6, False, "dew"),
    ("r-22", 100, 195.9, False, "bubble"), ("r-22", 150, 381.7, False, "bubble"),
    ("r-449a", 0, 24.3, False, "dew"), ("r-449a", 40, 71.8, False, "dew"),
    ("r-448a", 0, 24.3, False, "dew"), ("r-448a", 40, 72.1, False, "dew"),
    ("r-134a", -40, 14.8, True, "dew"), ("r-134a", 0, 6.5, False, "dew"), ("r-134a", 40, 35.0, False, "dew"),
    ("r-513a", -40, 11.8, True, "dew"), ("r-513a", 0, 9.5, False, "dew"), ("r-513a", 40, 40.1, False, "dew"),
    ("r-1234yf", -40, 11.5, True, "dew"), ("r-1234yf", 0, 9.2, False, "dew"), ("r-1234yf", 40, 38.4, False, "dew"),
    ("r-404a", -40, 4.3, False, "dew"), ("r-404a", 0, 32.6, False, "dew"), ("r-404a", 40, 85.4, False, "dew"),
    ("r-744", -40, 131.0, False, "dew"), ("r-744", 0, 291.0, False, "dew"), ("r-744", 40, 552.9, False, "dew"),
    ("r-744", 70, 838.1, False, "dew"), ("r-744", 85, 1018.0, False, "dew"),
]

class PTDataTests(unittest.TestCase):
    def test_all_refrigerants_present(self):
        self.assertEqual(sorted(FIVE), sorted(SLUGS))
        self.assertEqual(sorted(FINE), sorted(SLUGS))

    def test_pressure_increases_with_temperature(self):
        for slug in SLUGS:
            rows = FIVE[slug]["rows"]
            self.assertGreater(len(rows), 20, slug)
            for a, b in zip(rows, rows[1:]):
                self.assertGreater(b[0], a[0], slug)
                self.assertGreater(b[2], a[2], f"{slug} bubble not increasing at {b[0]} F")
                self.assertGreater(b[3], a[3], f"{slug} dew not increasing at {b[0]} F")
            d = FINE[slug]
            for key in ("bubble", "dew"):
                vals = d[key]
                self.assertEqual(len(vals), len(d["t"]), slug)
                for i in range(1, len(vals)):
                    self.assertGreater(vals[i], vals[i - 1], f"{slug} fine {key} at {d['t'][i]} F")

    def test_bubble_pressure_not_below_dew_pressure(self):
        # At a given temperature the saturated-liquid pressure is at least the saturated-vapor pressure.
        for slug in SLUGS:
            for r in FIVE[slug]["rows"]:
                self.assertGreaterEqual(r[2] + 0.15, r[3], f"{slug} at {r[0]} F bubble {r[2]} dew {r[3]}")

    def test_celsius_column(self):
        for slug in SLUGS:
            for t, c, *_ in FIVE[slug]["rows"]:
                self.assertAlmostEqual(c, (t - 32) * 5 / 9, delta=0.06, msg=f"{slug} {t} F")

    def test_published_reference_points_within_2_percent(self):
        for slug, t, v, vac, col in PUBLISHED:
            chart = -v * INHG if vac else v
            r = row5(slug, t)
            ours = r[2] if col == "bubble" else r[3]
            err = abs((ours + ATM) - (chart + ATM)) / (chart + ATM)
            self.assertLessEqual(err, 0.02, f"{slug} {t} F {col}: ours {ours} vs chart {chart:.2f} ({err:.2%})")

    def test_pages_exist_and_are_linked(self):
        index = (ROOT / "pt-chart" / "index.html").read_text()
        for slug in SLUGS:
            page = ROOT / "pt-chart" / f"{slug}.html"
            self.assertTrue(page.exists(), slug)
            html = page.read_text()
            self.assertIn(f'<link rel="canonical" href="https://608fieldprep.com/pt-chart/{slug}">', html)
            self.assertIn('"FAQPage"', html)
            self.assertNotIn("<\\/script>", html)
            self.assertIn(f'href="./{slug}"', index.replace(f'href="/pt-chart/{slug}"', f'href="./{slug}"').replace(f'href="{slug}"', f'href="./{slug}"'))
        for name in ("tools/index.html", "tools/superheat-subcooling.html", "tools/leak-rate.html", "cheat-sheet/index.html"):
            self.assertTrue((ROOT / name).exists(), name)

    def test_sitemap_lists_new_pages(self):
        sm = (ROOT / "sitemap.xml").read_text()
        for u in ["pt-chart/"] + [f"pt-chart/{s}" for s in SLUGS] + ["tools/", "tools/superheat-subcooling", "tools/leak-rate", "cheat-sheet/"]:
            self.assertIn(f"<loc>https://608fieldprep.com/{u}</loc>", sm)
        self.assertNotIn("thanks-", sm)
        self.assertNotIn("/d-", sm)

if __name__ == "__main__":
    unittest.main(verbosity=1)
