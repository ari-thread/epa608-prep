#!/usr/bin/env python3
"""Create a clean folder containing only files intended for public hosting."""
from pathlib import Path
import json
import re
import shutil

root = Path(__file__).resolve().parent
private = root / "private-downloads"
private_pdf = private / "608-609-cheat-sheet.pdf"
private_config = private / "paths.json"
has_private = private_pdf.exists() or private_config.exists()

download_template = (root / "cheat-sheet" / "download.html").read_text()
for placeholder in ("{{CHEAT_SHEET_PDF_PATH}}", "{{CHEAT_SHEET_DOWNLOAD_PAGE}}"):
    if placeholder not in download_template:
        raise SystemExit(f"Missing {placeholder} in cheat-sheet/download.html")

if has_private:
    if not (private_pdf.is_file() and private_config.is_file()):
        raise SystemExit("Incomplete private-downloads folder: both the PDF and paths.json are required.")
    private_paths = json.loads(private_config.read_text())
    for key in ("pdf_token", "download_page_token"):
        value = private_paths.get(key)
        if not isinstance(value, str) or not re.fullmatch(r"[0-9a-f]{64}", value):
            raise SystemExit(f"Invalid {key} in private-downloads/paths.json")
    if private_paths["pdf_token"] == private_paths["download_page_token"]:
        raise SystemExit("The PDF and download page must use different tokens.")
    pdf_dir = "cheat-sheet/d-" + private_paths["pdf_token"]
    download_name = "thanks-" + private_paths["download_page_token"]
    download_page = download_template.replace(
        "{{CHEAT_SHEET_PDF_PATH}}", "/" + pdf_dir + "/608-609-cheat-sheet.pdf"
    ).replace("{{CHEAT_SHEET_DOWNLOAD_PAGE}}", download_name)
else:
    download_name = "download"
    download_page = download_template.replace("{{CHEAT_SHEET_DOWNLOAD_PAGE}}", download_name)
    download_page = download_page.replace(
        "<p>Your 608 &amp; 609 Cheat Sheet is ready.</p>",
        "<p>The 608 &amp; 609 Cheat Sheet is not included in this build.</p>"
    )
    download_page = re.sub(r'<p class="cs-dl">.*?</p>', "", download_page)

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
    "epa-608-practice-test.html", "epa-608-universal-study-guide.html", "epa-608-evacuation-requirements.html", "refrigerant-pressure-temperature.html", "epa-608-exam-2027.html", "epa-608-leak-repair.html", "llms.txt", "a34d354d5d44a5d859d2c61afaae97f1.txt", "google9a39828cd19982e6.html",
    "609/index.html", "609/app.js", "609/config.js", "609/questions.js", "609/reference.js",
    "609/unlock.html", "609/unlock.js", "609/epa-609-practice-test.html", "609/epa-609-study-guide.html",
    "609/r-1234yf-service.html", "609/sources.html", "609/SOURCES.md",
    "pt.css", "pt-chart/index.html", "pt-chart/r-1234yf.html", "pt-chart/r-134a.html", "pt-chart/r-22.html", "pt-chart/r-290.html", "pt-chart/r-32.html", "pt-chart/r-404a.html", "pt-chart/r-407c.html", "pt-chart/r-410a.html", "pt-chart/r-448a.html", "pt-chart/r-449a.html", "pt-chart/r-454b.html", "pt-chart/r-513a.html", "pt-chart/r-744.html", "tools/index.html", "tools/superheat-subcooling.html", "tools/superheat-subcooling.js", "tools/leak-rate.html", "tools/leak-rate.js", "tools/pt-data.js", "cheat-sheet/index.html", "cheat-sheet/restore.js", "cheat-sheet/save-code.js", "cheat-sheet/preview-1.png", "cheat-sheet/preview-2.png"
]
for name in files:
    (out / name).parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(root / name, out / name)
if has_private:
    (out / pdf_dir).mkdir(parents=True)
    shutil.copyfile(private_pdf, out / pdf_dir / "608-609-cheat-sheet.pdf")
else:
    print("Private cheat sheet not found; built a download page without the PDF.")
(out / "cheat-sheet" / (download_name + ".html")).write_text(download_page)

# Wrangler automatically bundles functions/_middleware.js from the project root.
# Keep it outside deploy/ so it runs as a Pages Function rather than a public asset.
print("Public files copied to", out)
