#!/usr/bin/env python3
"""Set the public site URL for canonical links, robots.txt, and sitemap.xml.
Usage: python3 set_site_url.py https://your-site.example/
"""
from pathlib import Path
import re, sys
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent
PAGES = ['', 'core-practice.html', 'type-1-practice.html', 'type-2-practice.html', 'type-3-practice.html', 'a2l-refrigerants.html']

def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    url = sys.argv[1].strip()
    parsed = urlparse(url)
    if parsed.scheme != "https" or not parsed.netloc:
        sys.exit("Provide a full https:// URL.")
    if not url.endswith("/"):
        url += "/"
    entries = "\n".join(f"  <url><loc>{url}{p}</loc><lastmod>2026-12-26</lastmod></url>" for p in PAGES)
    (ROOT / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries + "\n</urlset>\n")
    (ROOT / "robots.txt").write_text("User-agent: *\nAllow: /\n\nSitemap: " + url + "sitemap.xml\n")
    for p in PAGES:
        f = ROOT / (p or "index.html")
        s = f.read_text()
        s = re.sub(r'\n?<!-- canonical -->.*?<!-- /canonical -->', "", s, flags=re.S)
        tag = f'\n<!-- canonical --><link rel="canonical" href="{url}{p}"><meta property="og:url" content="{url}{p}"><!-- /canonical -->'
        s = s.replace("</head>", tag + "\n</head>", 1)
        f.write_text(s)
    print("Updated SEO URLs to", url)

if __name__ == "__main__":
    main()
