#!/usr/bin/env python3
"""Validate content, licensing, and static delivery. Run: python3 test_app.py"""
import functools
import http.server
import json
import re
import subprocess
import threading
import unittest
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent

def node(code):
    p = subprocess.run(["node", "-e", code], cwd=ROOT, text=True, capture_output=True)
    if p.returncode:
        raise AssertionError(p.stdout + "\n" + p.stderr)
    return json.loads(p.stdout) if p.stdout.strip() else None

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

class AppTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.q = node("console.log(JSON.stringify(require('./questions.js')))")
        handler = functools.partial(Quiet, directory=str(ROOT))
        cls.server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()
        cls.base = f"http://127.0.0.1:{cls.server.server_address[1]}/"

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()

    def test_question_schema(self):
        for q in self.q:
            with self.subTest(id=q.get("id")):
                for key in ("id", "section", "topic", "question", "explanation", "citation"):
                    self.assertIsInstance(q.get(key), str)
                    self.assertTrue(q[key].strip(), key)
                self.assertIn(q["section"], ("core", "type1", "type2", "type3"))
                self.assertIsInstance(q.get("isA2L"), bool)
                self.assertEqual(len(q["choices"]), 4)
                self.assertTrue(all(isinstance(c, str) and c.strip() for c in q["choices"]))
                self.assertEqual(len(set(c.strip().lower() for c in q["choices"])), 4)
                self.assertIs(type(q["answerIndex"]), int)
                self.assertIn(q["answerIndex"], range(4))
                self.assertGreaterEqual(len(q["explanation"]), 40)

    def test_unique_questions(self):
        ids = [q["id"] for q in self.q]
        self.assertEqual(len(ids), len(set(ids)))
        norm = lambda s: re.sub(r"[^a-z0-9]+", " ", s.lower()).strip()
        texts = [norm(q["question"]) for q in self.q]
        self.assertEqual(len(texts), len(set(texts)))

    def test_section_counts(self):
        targets = {"core": 30, "type1": 25, "type2": 35, "type3": 30}
        self.assertGreaterEqual(len(self.q), 120)
        for sec, minimum in targets.items():
            self.assertGreaterEqual(sum(q["section"] == sec for q in self.q), minimum, sec)

    def test_javascript_syntax(self):
        for f in sorted(ROOT.glob("*.js")):
            p = subprocess.run(["node", "--check", str(f)], capture_output=True, text=True)
            self.assertEqual(p.returncode, 0, f"{f.name}: {p.stderr}")

    def test_static_delivery(self):
        files = ["index.html", "styles.css", "app.js", "questions.js", "core.js", "config.js",
                 "reference.js", "license.js", "unlock.html", "unlock.js", "sw.js", "robots.txt", "sitemap.xml",
                 "manifest.webmanifest", "favicon.svg", "core-practice.html",
                 "type-1-practice.html", "type-2-practice.html", "type-3-practice.html",
                 "a2l-refrigerants.html", "epa-608-practice-test.html", "epa-608-universal-study-guide.html", "epa-608-evacuation-requirements.html", "refrigerant-pressure-temperature.html", "epa-608-exam-2027.html", "epa-608-leak-repair.html", "llms.txt", "a34d354d5d44a5d859d2c61afaae97f1.txt"]
        for f in files:
            with self.subTest(file=f):
                with urllib.request.urlopen(self.base + f, timeout=10) as r:
                    self.assertEqual(r.status, 200)
                    self.assertTrue(r.read())
        index = (ROOT / "index.html").read_text()
        for ref in re.findall(r'(?:src|href)="\./([^"#?]+)', index):
            self.assertTrue((ROOT / ref).exists(), ref)
        ET.parse(ROOT / "sitemap.xml")

    def test_study_logic(self):
        result = node(r"""
        const assert = require('assert');
        const Q = require('./questions.js'), C = require('./core.js'), R = require('./reference.js');
        const by = Object.fromEntries(Q.map(q => [q.id,q]));
        const free = C.freeIds(Q);
        for (const s of Object.keys(C.SECTIONS)) {
          assert.equal(Q.filter(q => q.section === s && free.has(q.id)).length, 10);
        }
        const d = C.diagnostic(Q, free);
        assert.equal(d.length, 20);
        assert.equal(new Set(d.map(q=>q.id)).size, 20);
        for (const s of Object.keys(C.SECTIONS)) assert.equal(d.filter(q=>q.section===s).length,5);
        assert(d.every(q=>free.has(q.id)));

        const st = C.initialState();
        const ex = C.examQuestions(Q,'universal',st);
        assert.equal(ex.length,100);
        assert.equal(new Set(ex.map(q=>q.id)).size,100);
        assert(ex.every(q=>!q.supplemental));
        for (const s of Object.keys(C.SECTIONS)) assert.equal(C.examQuestions(Q,s,st).length,25);

        const session = {items:C.makeItems(ex),answers:{}};
        const seen = {};
        ex.forEach((q,i)=>{
          seen[q.section]=(seen[q.section]||0)+1;
          session.answers[i] = seen[q.section] <= (q.section==='core'?17:18) ? q.answerIndex : (q.answerIndex+1)%4;
        });
        let sc=C.score(session,by);
        assert.equal(sc.sections.core.correct,17);
        assert.equal(sc.esco,false); assert.equal(sc.federal,false);
        const idx=ex.findIndex((q,i)=>q.section==='core' && session.answers[i]!==q.answerIndex);
        session.answers[idx]=ex[idx].answerIndex;
        sc=C.score(session,by);
        assert.equal(sc.esco,true); assert.equal(sc.federal,true);

        const q=Q[0], now=1000;
        C.record(st,q,false,'practice',now);
        assert.equal(st.review[q.id].stage,0);
        C.record(st,q,true,'review',now+1);
        assert.equal(st.review[q.id].stage,1);
        assert.equal(st.review[q.id].due,now+1+C.DAY);
        C.record(st,q,true,'review',now+2);
        assert.equal(st.review[q.id],undefined);

        assert.equal(R.evacuation.length,6);
        assert.deepEqual(R.evacuation.map(r=>r.slice(2)), [
          ['0 psig','0 psig'],['0 psig','0 psig'],['4 in Hg vacuum','10 in Hg vacuum'],
          ['4 in Hg vacuum','10 in Hg vacuum'],['4 in Hg vacuum','15 in Hg vacuum'],
          ['25 mm Hg absolute','25 mm Hg absolute']]);
        for (const drill of Object.values(R.drills)) {
          assert(drill.items.length>=10);
          for (const row of drill.items) {
            assert.equal(row.length,7);
            assert.equal(new Set(row.slice(1,5)).size,4, row[0]);
          }
        }
        console.log(JSON.stringify({ok:true}));
        """)
        self.assertTrue(result["ok"])

    def test_licensing(self):
        result = node(r"""
        const assert=require('assert'), L=require('./license.js');
        const local={protocol:'http:',hostname:'localhost'};
        const remote={protocol:'https:',hostname:'prep.example.org'};
        const cfg={provider:'gumroad',gumroad:{productId:'prod',maxUses:0},
          lemonsqueezy:{storeId:'1',productId:'2'},
          demo:{enabled:true,key:'DEMO',localOnly:true}};
        const reply=(data,ok=true)=>async()=>({ok,status:ok?200:404,json:async()=>data});
        (async()=>{
          assert((await L.verify('DEMO',cfg,{location:local})).ok);
          assert(!(await L.verify('DEMO',cfg,{location:remote,fetch:reply({success:false},false)})).ok);
          let sent;
          const good=await L.verify('KEY',cfg,{location:remote,fetch:async(u,o)=>{
            sent={u,body:o.body}; return {ok:true,status:200,json:async()=>({success:true,uses:1,purchase:{refunded:false}})};
          }});
          assert(good.ok);
          assert.equal(sent.u,'https://api.gumroad.com/v2/licenses/verify');
          assert.equal(new URLSearchParams(sent.body).get('product_id'),'prod');
          assert(L.storedLicenseValid(good.license,cfg,remote));
          assert(!(await L.verify('KEY',cfg,{location:remote,fetch:reply({success:true,purchase:{refunded:true}})})).ok);
          cfg.provider='lemonsqueezy';
          const ls={valid:true,license_key:{status:'active'},meta:{store_id:1,product_id:2}};
          assert((await L.verify('KEY',cfg,{location:remote,fetch:reply(ls)})).ok);
          ls.meta.product_id=3;
          assert(!(await L.verify('KEY',cfg,{location:remote,fetch:reply(ls)})).ok);
          assert.equal(L.safeUrl('javascript:alert(1)'),'');
          console.log(JSON.stringify({ok:true}));
        })().catch(e=>{console.error(e);process.exit(1)});
        """)
        self.assertTrue(result["ok"])

    def test_stripe_provider(self):
        result = node(r'''
const assert = require('assert'), fs = require('fs'), vm = require('vm');
const STORE = 'epa608-field-prep-v1';
const data = new Map();
let failStorage = false;
const localStorage = {
  getItem: k => data.has(k) ? data.get(k) : null,
  setItem: (k,v) => { if(failStorage) throw new Error('storage unavailable'); data.set(k,String(v)); }
};
const tick = () => new Promise(r => setImmediate(r));
const mock=require('./license_test_mock.js')({cs_live_Example123:'prod_VtsrgnrRVjAo9d'});

function page(url) {
  const elements = {};
  const docEvents = {}, winEvents = {};
  let loc = new URL(url);
  const location = {
    get protocol(){return loc.protocol;}, get hostname(){return loc.hostname;},
    get pathname(){return loc.pathname;}, get search(){return loc.search;},
    get hash(){return loc.hash;}, get href(){return loc.href;},
    assign(u){ this.assigned=u; }
  };
  function el(id) {
    if (!elements[id]) {
      const attrs = {};
      elements[id] = {
        id, tagName:id==='pro-button'?'A':'DIV', hidden:false, open:false,
        textContent:'', innerHTML:'', value:'', dataset:{},
        classList:{add(){},remove(){},toggle(){}},
        setAttribute(k,v){attrs[k]=String(v);}, getAttribute(k){return attrs[k];},
        set href(v){attrs.href=String(v);}, get href(){return attrs.href;},
        events:{}, addEventListener(k,f){this.events[k]=f;},
        showModal(){this.open=true;}, close(){this.open=false;}, focus(){}
      };
    }
    return elements[id];
  }
  el('main').dataset={store:STORE,productName:'Pro'};
  const document = {
    getElementById:el, querySelector:s=>el(s), querySelectorAll:()=>[],
    body:el('body'), addEventListener:(k,f)=>{docEvents[k]=f;}
  };
  const window = {
    location, localStorage, URL, URLSearchParams, atob, TextDecoder, AbortController,
    addEventListener:(k,f)=>{(winEvents[k] ||= []).push(f);},
    navigator:{onLine:true}, scrollTo(){},
    fetch:mock.fetch
  };
  const context = {
    window, document, location, localStorage, navigator:window.navigator,
    URL, URLSearchParams, atob, TextDecoder, AbortController, console,
    history:{replaceState(_,__,u){loc=new URL(u,loc);},pushState(_,__,u){loc=new URL(u,loc);}},
    setTimeout:()=>0, clearTimeout(){}, setInterval(){},
    fetch:mock.fetch
  };
  window.window=window;
  vm.createContext(context);
  const files=loc.pathname.endsWith('unlock.html')
    ? ['config.js','core.js','license.js','unlock.js']
    : ['config.js','questions.js','reference.js','core.js','license.js','app.js'];
  for(const f of files) vm.runInContext(fs.readFileSync(f,'utf8'),context,{filename:f});
  return {
    window, el, location, cfg:window.EPA_CONFIG,
    click(anchor=true) {
      if(anchor) el('pro-button').dataset.action='unlock';
      const t=anchor?el('pro-button'):{tagName:'BUTTON',dataset:{action:'unlock'}};
      t.closest=()=>t;
      const e={target:t,prevented:false,preventDefault(){this.prevented=true;}};
      docEvents.click(e); return e;
    },
    submitDemo(key) {
      el('license-key').value=key;
      const button={disabled:false};
      docEvents.submit({preventDefault(){},target:{id:'license-form',querySelector:()=>button}});
    }
  };
}
const saved=()=>JSON.parse(localStorage.getItem(STORE)||'null');

(async()=>{
  const base='https://prep.example.org/sub/';
  let p=page(base+'index.html');
  const cfg=p.cfg, checkout=cfg.stripe.checkoutUrl;
  assert.equal(cfg.provider,'stripe');
  assert.equal(cfg.price,19);
  assert(checkout.startsWith('https://buy.stripe.com/'));
  assert(fs.readFileSync('index.html','utf8').includes('href="'+checkout+'" data-action="unlock"'));
  assert.equal(p.el('pro-button').getAttribute('href'),checkout);
  assert.equal(p.click(true).prevented,true);
  assert.equal(p.el('unlock').open,true);
  assert(p.el('unlock-body').innerHTML.includes(checkout));
  assert(p.el('unlock-body').innerHTML.includes('unlock.html#restore'));
  p.el('unlock').close();
  p.click(false);
  assert.equal(p.el('unlock').open,true);
  assert.equal(p.location.assigned,undefined);

  const fake=page(base+'unlock.html?session_id=cs_live_Fake123');
  await tick();
  assert.equal(saved(),null);
  assert.notEqual(fake.el('unlock-heading').textContent,'Pro is unlocked');

  for(const suffix of ['', '?session_id=', '?session_id=cs_', '?session_id=invalid',
      '?session_id={CHECKOUT_SESSION_ID}', '?session_id='+encodeURIComponent('cs_abc<script>')]) {
    const u=page(base+'unlock.html'+suffix);
    await tick();
    assert.equal(saved(),null,suffix);
    assert.notEqual(u.el('unlock-heading').textContent,'Pro is unlocked');
  }

  const initial=p.window.EPA_CORE.initialState();
  initial.history=[{title:'Earlier diagnostic'}];
  localStorage.setItem(STORE,JSON.stringify(initial));
  const u=page(base+'unlock.html?session_id=cs_live_Example123');
  await tick();
  assert.equal(saved().license.provider,'stripe');
  assert.equal(saved().license.token,mock.token(cfg.stripe.productId));
  assert.equal(saved().license.checkoutCode,'cs_live_Example123');
  assert.equal(saved().license.key,undefined);
  assert.equal(saved().history[0].title,'Earlier diagnostic');
  assert.equal(u.el('unlock-heading').textContent,'Pro is unlocked');
  assert.equal(u.location.search,'');
  assert.equal(u.location.pathname,'/sub/unlock.html');

  p=page(base+'index.html');
  assert.equal(p.el('pro-button').textContent,'Pro active');
  assert.equal(p.click(true).prevented,true);
  assert.equal(p.el('unlock').open,true);

  const L=p.window.EPA_LICENSE, remote={protocol:'https:',hostname:'prep.example.org'};
  assert(L.storedLicenseValid(saved().license,cfg,remote));
  const offline=await L.checkLicense(saved().license,cfg,{location:remote,fetch:()=>{throw Error('offline');}});
  assert(!offline.ok && offline.network && !offline.invalid);
  assert(!L.storedLicenseValid({provider:'stripe',key:'cs_live_Example123',productId:cfg.stripe.productId,verifiedAt:Date.now()},cfg,remote));
  mock.state.offline=true;
  p=page(base+'index.html'); await tick();
  assert.equal(p.el('pro-button').textContent,'Pro active');
  mock.state.offline=false;
  mock.state.revoked=true;
  p=page(base+'index.html'); await tick();
  assert.notEqual(p.el('pro-button').textContent,'Pro active');
  assert.equal(saved().license,null);
  mock.state.revoked=false;
  const other=JSON.parse(JSON.stringify(cfg)); other.stripe.productId='prod_other';
  assert(!L.storedLicenseValid(saved().license,other,remote));

  data.clear();
  const restore=page(base+'unlock.html');
  restore.el('restore-email').value='buyer@example.com';
  restore.el('restore-last4').value='0000';
  await restore.el('email-restore-form').events.submit({preventDefault(){}});
  assert.equal(saved(),null);
  restore.el('restore-last4').value='4242';
  await restore.el('email-restore-form').events.submit({preventDefault(){}});
  assert.equal(saved().license.token,mock.token(cfg.stripe.productId));

  data.clear();
  const codeRestore=page(base+'unlock.html');
  codeRestore.el('restore-code-email').value='buyer@example.com';
  codeRestore.el('restore-code').value=base+'unlock.html?session_id=cs_live_Example123';
  await codeRestore.el('restore-form').events.submit({preventDefault(){}});
  assert.equal(saved().license.token,mock.token(cfg.stripe.productId));

  data.clear();
  failStorage=true;
  const failed=page(base+'unlock.html?session_id=cs_live_Example123');
  await tick();
  assert.notEqual(failed.el('unlock-heading').textContent,'Pro is unlocked');
  failStorage=false;

  const local=page('http://localhost:8000/index.html');
  assert.equal(local.click(true).prevented,true);
  assert.equal(local.el('unlock').open,true);
  assert(local.el('unlock-body').innerHTML.includes(checkout));
  assert(local.el('unlock-body').innerHTML.includes('id="license-form"'));
  local.submitDemo(cfg.demo.key);
  await tick();
  assert.equal(saved().license.provider,'demo');
  assert.equal(local.el('pro-button').textContent,'Pro active');
  assert(!L.storedLicenseValid(saved().license,cfg,remote));
  assert(!(await L.verify(cfg.demo.key,cfg,{location:remote,fetch:()=>{throw Error('offline');}})).ok);

  data.clear();
  const disk=page('file:///tmp/epa608/index.html');
  disk.click(true); disk.submitDemo(cfg.demo.key); await tick();
  assert.equal(saved().license.provider,'demo');
  console.log(JSON.stringify({ok:true}));
})().catch(e=>{console.error(e);process.exit(1);});
''')
        self.assertTrue(result["ok"])

    def test_unlock_relative_assets(self):
        unlock = (ROOT / "unlock.html").read_text()
        refs = re.findall(r'(?:src|href)="([^"]+)"', unlock)
        for ref in refs:
            if ref.startswith("https://buy.stripe.com/"):
                continue
            self.assertTrue(ref.startswith("./"), ref)
            self.assertTrue((ROOT / ref[2:]).exists(), ref)
        self.assertNotIn(chr(92) + "/script>", unlock)
        self.assertEqual(unlock.count("</script>"), 4)

if __name__ == "__main__":
    unittest.main(verbosity=2)
