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
    "a2l-refrigerants.html",
    "epa-608-practice-test.html", "epa-608-universal-study-guide.html", "epa-608-evacuation-requirements.html", "refrigerant-pressure-temperature.html", "epa-608-exam-2027.html", "epa-608-leak-repair.html", "llms.txt", "a34d354d5d44a5d859d2c61afaae97f1.txt", "google9a39828cd19982e6.html"
]
for name in files:
    shutil.copy2(root / name, out / name)
# Wrangler automatically bundles functions/_middleware.js from the project root.
# Keep it outside deploy/ so it runs as a Pages Function rather than a public asset.
print("Public files copied to", out)
