#!/usr/bin/env python3
"""Validate the 609 Field Prep question bank, pages, and unlock separation. Run: python3 test_609.py"""
import html
import json
import re
import subprocess
import unittest
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent
D = ROOT / "609"
SECTIONS = ("cert", "equipment", "refrigerants", "service", "sales", "safety")

def node(code):
    p = subprocess.run(["node", "-e", code], cwd=ROOT, text=True, capture_output=True)
    if p.returncode:
        raise AssertionError(p.stdout + "\n" + p.stderr)
    return json.loads(p.stdout) if p.stdout.strip() else None

class Text(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []
        self.skip = 0
    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style"):
            self.skip += 1
    def handle_endtag(self, tag):
        if tag in ("script", "style") and self.skip:
            self.skip -= 1
    def handle_data(self, data):
        if not self.skip:
            self.parts.append(data)

def visible_text(path):
    t = Text()
    t.feed(path.read_text())
    return re.sub(r"\s+", " ", html.unescape(" ".join(t.parts)))

class Bank609Tests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.q = node("console.log(JSON.stringify(require('./609/questions.js')))")

    def test_schema(self):
        for q in self.q:
            with self.subTest(id=q.get("id")):
                for key in ("id", "section", "topic", "question", "explanation", "citation"):
                    self.assertIsInstance(q.get(key), str)
                    self.assertTrue(q[key].strip(), key)
                self.assertIn(q["section"], SECTIONS)
                self.assertIsInstance(q.get("free"), bool)
                self.assertEqual(len(q["choices"]), 4)
                self.assertTrue(all(isinstance(c, str) and c.strip() for c in q["choices"]))
                self.assertEqual(len(set(c.strip().lower() for c in q["choices"])), 4)
                self.assertIs(type(q["answerIndex"]), int)
                self.assertIn(q["answerIndex"], range(4))
                self.assertGreaterEqual(len(q["explanation"]), 40)

    def test_answer_key_text_not_duplicated_in_choices(self):
        for q in self.q:
            correct = q["choices"][q["answerIndex"]].strip().lower()
            self.assertEqual(sum(c.strip().lower() == correct for c in q["choices"]), 1, q["id"])

    def test_no_duplicates(self):
        ids = [q["id"] for q in self.q]
        self.assertEqual(len(ids), len(set(ids)))
        norm = lambda s: re.sub(r"[^a-z0-9]+", " ", s.lower()).strip()
        texts = [norm(q["question"]) for q in self.q]
        self.assertEqual(len(texts), len(set(texts)))

    def test_counts(self):
        self.assertGreaterEqual(len(self.q), 80)
        self.assertLessEqual(len(self.q), 120)
        for sec in SECTIONS:
            self.assertGreaterEqual(sum(q["section"] == sec for q in self.q), 8, sec)
        free = [q for q in self.q if q["free"]]
        self.assertEqual(len(free), 25)
        for sec in SECTIONS:
            self.assertGreaterEqual(sum(q["section"] == sec for q in free), 2, sec)

    def test_ids_match_sections(self):
        prefix = {"cert": "CERT", "equipment": "EQ", "refrigerants": "REF", "service": "SVC", "sales": "SAL", "safety": "SAF"}
        for q in self.q:
            self.assertTrue(q["id"].startswith(prefix[q["section"]] + "-"), q["id"])

    def test_javascript_syntax(self):
        for f in sorted(D.glob("*.js")):
            p = subprocess.run(["node", "--check", str(f)], capture_output=True, text=True)
            self.assertEqual(p.returncode, 0, f"{f.name}: {p.stderr}")

    def test_config_separate_from_608(self):
        cfg609 = node("global.window={};require('./609/config.js');console.log(JSON.stringify(window.EPA609_CONFIG))")
        cfg608 = node("global.window={};require('./config.js');console.log(JSON.stringify(window.EPA_CONFIG))")
        self.assertEqual(cfg609["price"], 9)
        self.assertNotEqual(cfg609["stripe"]["productId"], cfg608["stripe"]["productId"])
        self.assertNotEqual(cfg609["stripe"]["checkoutUrl"], cfg608["stripe"]["checkoutUrl"])
        self.assertEqual(set(cfg609["sections"]), set(SECTIONS))
        app = (D / "app.js").read_text() + (D / "unlock.js").read_text()
        self.assertIn('"epa609-field-prep-v1"', app)
        self.assertNotIn("epa608-field-prep-v1\"", app.replace('Separate from the 608 store ("epa608-field-prep-v1")', ""))

class Pages609Tests(unittest.TestCase):
    pages = ["index.html", "epa-609-practice-test.html", "epa-609-study-guide.html", "r-1234yf-service.html", "sources.html", "unlock.html"]

    def test_files_exist_and_links_resolve(self):
        for name in self.pages + ["app.js", "config.js", "questions.js", "reference.js", "unlock.js", "SOURCES.md"]:
            self.assertTrue((D / name).exists(), name)
        for name in self.pages:
            s = (D / name).read_text()
            for ref in re.findall(r'(?:src|href)="(\.{1,2}/[^"#?]*)', s):
                target = (D / ref).resolve()
                if ref.endswith("/"):
                    target = target / "index.html"
                self.assertTrue(target.exists(), f"{name}: {ref}")

    def test_canonicals(self):
        expect = {
            "index.html": "https://608fieldprep.com/609/",
            "epa-609-practice-test.html": "https://608fieldprep.com/609/epa-609-practice-test",
            "epa-609-study-guide.html": "https://608fieldprep.com/609/epa-609-study-guide",
            "r-1234yf-service.html": "https://608fieldprep.com/609/r-1234yf-service",
            "sources.html": "https://608fieldprep.com/609/sources",
        }
        for name, url in expect.items():
            s = (D / name).read_text()
            self.assertIn(f'<link rel="canonical" href="{url}">', s, name)
        self.assertIn('content="noindex"', (D / "unlock.html").read_text())

    def test_faq_jsonld_matches_visible_text(self):
        for name in self.pages:
            s = (D / name).read_text()
            vis = visible_text(D / name)
            for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
                data = json.loads(block)
                nodes = data.get("@graph", [data])
                for n in nodes:
                    if n.get("@type") != "FAQPage":
                        continue
                    for item in n["mainEntity"]:
                        q = re.sub(r"\s+", " ", item["name"])
                        a = re.sub(r"\s+", " ", html.unescape(re.sub("<[^>]+>", "", item["acceptedAnswer"]["text"])))
                        self.assertIn(q, vis, f"{name}: {q}")
                        self.assertIn(a, vis, f"{name}: {a[:60]}")

    def test_sitemap_and_llms(self):
        locs = [e.text for e in ET.parse(ROOT / "sitemap.xml").getroot().iter("{http://www.sitemaps.org/schemas/sitemap/0.9}loc")]
        llms = (ROOT / "llms.txt").read_text()
        for u in ["https://608fieldprep.com/609/", "https://608fieldprep.com/609/epa-609-practice-test",
                  "https://608fieldprep.com/609/epa-609-study-guide", "https://608fieldprep.com/609/r-1234yf-service"]:
            self.assertIn(u, locs)
            self.assertIn(u, llms)
        self.assertIn("https://608fieldprep.com/", locs)

    def test_cross_links(self):
        self.assertIn('href="./609/"', (ROOT / "index.html").read_text())
        self.assertIn('href="../index.html"', (D / "index.html").read_text())

    def test_practice_test_answers_match_bank(self):
        q = {x["question"]: x for x in node("console.log(JSON.stringify(require('./609/questions.js')))")}
        s = (D / "epa-609-practice-test.html").read_text()
        blocks = re.findall(r'<div class="practice-q"><p><strong>\d+\. (.*?)</strong></p>.*?<b>Answer: ([A-D])\. (.*?)</b>', s, re.S)
        self.assertEqual(len(blocks), 12)
        for question, letter, answer in blocks:
            item = q[html.unescape(question)]
            self.assertEqual("ABCD"[item["answerIndex"]], letter, question)
            self.assertEqual(item["choices"][item["answerIndex"]], html.unescape(answer), question)

    def test_unlock_separation(self):
        result = node(r'''
const assert = require('assert'), fs = require('fs'), vm = require('vm');
const data = new Map();
const localStorage = { getItem: k => data.has(k) ? data.get(k) : null, setItem: (k, v) => data.set(k, String(v)) };
const mock = require('./license_test_mock.js')({
  cs_live_608buyer: 'prod_VtsrgnrRVjAo9d',
  cs_live_608again: 'prod_VtsrgnrRVjAo9d',
  cs_live_609buyer: 'prod_VtvAaUCpAzSNlQ'
});
function page(path, files) {
  const elements = {};
  let loc = new URL('https://608fieldprep.com' + path);
  const location = { get protocol(){return loc.protocol;}, get hostname(){return loc.hostname;}, get pathname(){return loc.pathname;},
    get search(){return loc.search;}, get hash(){return loc.hash;}, get href(){return loc.href;} };
  function el(id) {
    if (!elements[id]) elements[id] = { id, hidden: false, textContent: '', innerHTML: '', value: '', dataset: {},
      classList: { add(){}, remove(){}, toggle(){} }, setAttribute(){}, getAttribute(){ return undefined; },
      events: {}, addEventListener(k, f){ this.events[k] = f; }, focus(){} };
    return elements[id];
  }
  el('main').dataset = path.startsWith('/609/')
    ? { store: 'epa609-field-prep-v1', productName: '609 Pro' }
    : { store: 'epa608-field-prep-v1', productName: 'Pro' };
  const document = { getElementById: el, querySelector: s => el(s), querySelectorAll: () => [], body: el('body'), addEventListener(){} };
  const context = { window: { location, localStorage, addEventListener(){}, navigator: { onLine: true }, fetch: mock.fetch }, document, location, localStorage,
    URL, URLSearchParams, atob, TextDecoder, console, history: { replaceState(_, __, u) { loc = new URL(u, loc); }, pushState(){} },
    setTimeout: () => 0, clearTimeout(){}, setInterval(){}, fetch: mock.fetch };
  context.window.window = context.window;
  vm.createContext(context);
  for (const f of files) vm.runInContext(fs.readFileSync(f, 'utf8'), context, { filename: f });
  return { el, window: context.window };
}
const tick = () => new Promise(r => setImmediate(r));
(async () => {
  // A 608 purchase stored under the 608 key must not unlock 609.
  const initial608 = { provider: 'stripe', token: mock.token('prod_VtsrgnrRVjAo9d'), productId: 'prod_VtsrgnrRVjAo9d', verifiedAt: Date.now() };
  data.set('epa608-field-prep-v1', JSON.stringify({ license: initial608 }));
  let u = page('/609/unlock.html', ['609/config.js', 'core.js', 'license.js', '609/unlock.js']);
  await tick();
  assert.equal(data.has('epa609-field-prep-v1'), false);
  assert.notEqual(u.el('unlock-heading').textContent, '609 Pro is unlocked');

  // A 609 purchase writes only the 609 key and records the 609 product.
  u = page('/609/unlock.html?session_id=cs_live_609buyer', ['609/config.js', 'core.js', 'license.js', '609/unlock.js']);
  await tick();
  const lic609 = JSON.parse(data.get('epa609-field-prep-v1')).license;
  assert.equal(lic609.token, mock.token('prod_VtvAaUCpAzSNlQ'));
  assert.equal(lic609.productId, 'prod_VtvAaUCpAzSNlQ');
  assert.equal(u.el('unlock-heading').textContent, '609 Pro is unlocked');
  assert.equal(JSON.parse(data.get('epa608-field-prep-v1')).license.token, initial608.token);

  // Stored licenses are only valid for their own product config.
  const L = u.window.EPA_LICENSE, remote = { protocol: 'https:', hostname: '608fieldprep.com' };
  const cfg609 = u.window.EPA609_CONFIG;
  const cfg608 = (() => { const c = { window: {} }; vm.createContext(c); vm.runInContext(fs.readFileSync('config.js', 'utf8'), c); return c.window.EPA_CONFIG; })();
  assert(L.storedLicenseValid(lic609, cfg609, remote));
  assert(!L.storedLicenseValid(lic609, cfg608, remote));
  const lic608 = JSON.parse(data.get('epa608-field-prep-v1')).license;
  assert(L.storedLicenseValid(lic608, cfg608, remote));
  assert(!L.storedLicenseValid(lic608, cfg609, remote));

  // A well-formed but unpaid session, or a purchase for another product, does not unlock.
  data.delete('epa609-field-prep-v1');
  for (const id of ['cs_live_fake', 'cs_live_608buyer']) {
    page('/609/unlock.html?session_id=' + id, ['609/config.js', 'core.js', 'license.js', '609/unlock.js']);
    await tick();
    assert.equal(data.has('epa609-field-prep-v1'), false, id);
  }
  assert(!L.storedLicenseValid({ provider: 'stripe', key: 'cs_live_609buyer', productId: cfg609.stripe.productId }, cfg609, remote));

  const restored = page('/609/unlock.html', ['609/config.js', 'core.js', 'license.js', '609/unlock.js']);
  restored.el('restore-email').value = 'buyer@example.com';
  restored.el('restore-last4').value = '4242';
  await restored.el('email-restore-form').events.submit({ preventDefault(){} });
  assert.equal(JSON.parse(data.get('epa609-field-prep-v1')).license.productId, cfg609.stripe.productId);

  // Invalid session ids do not unlock.
  data.delete('epa609-field-prep-v1');
  for (const suffix of ['?session_id=', '?session_id=cs_', '?session_id={CHECKOUT_SESSION_ID}']) {
    const p = page('/609/unlock.html' + suffix, ['609/config.js', 'core.js', 'license.js', '609/unlock.js']);
    await tick();
    assert.equal(data.has('epa609-field-prep-v1'), false, suffix);
  }

  // The 608 unlock page still writes only its own key.
  data.clear();
  const v = page('/unlock.html?session_id=cs_live_608again', ['config.js', 'core.js', 'license.js', 'unlock.js']);
  await tick();
  assert.equal(JSON.parse(data.get('epa608-field-prep-v1')).license.productId, 'prod_VtsrgnrRVjAo9d');
  assert.equal(data.has('epa609-field-prep-v1'), false);
  console.log(JSON.stringify({ ok: true }));
})().catch(e => { console.error(e); process.exit(1); });
''')
        self.assertTrue(result["ok"])

if __name__ == "__main__":
    unittest.main(verbosity=2)
