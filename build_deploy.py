#!/usr/bin/env python3
"""Create a clean folder containing only files intended for public hosting."""
from pathlib import Path
import shutil

root = Path(__file__).resolve().parent
out = root / "deploy"
if out.exists():
    shutil.rmtree(out)
out.mkdir()
files = [
    "index.html", "styles.css", "app.js", "questions.js", "core.js", "config.js",
    "reference.js", "license.js", "unlock.html", "unlock.js", "sw.js", "robots.txt", "sitemap.xml",
    "manifest.webmanifest", "favicon.svg", "core-practice.html",
    "type-1-practice.html", "type-2-practice.html", "type-3-practice.html",
    "a2l-refrigerants.html"
]
for name in files:
    shutil.copy2(root / name, out / name)
print("Public files copied to", out)
