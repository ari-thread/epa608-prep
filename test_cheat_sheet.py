#!/usr/bin/env python3
"""Test private cheat sheet delivery. Run: python3 test_cheat_sheet.py"""
import json
import secrets
import shutil
import subprocess
import ast
import re
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent


class CheatSheetTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        shutil.copy2(ROOT / "build_deploy.py", self.root / "build_deploy.py")
        shutil.copy2(ROOT / ".gitignore", self.root / ".gitignore")
        tree = ast.parse((ROOT / "build_deploy.py").read_text())
        files = next(
            ast.literal_eval(n.value) for n in tree.body
            if isinstance(n, ast.Assign) and any(isinstance(t, ast.Name) and t.id == "files" for t in n.targets)
        )
        for name in files + ["cheat-sheet/download.html"]:
            target = self.root / name
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(ROOT / name, target)

    def build(self):
        return subprocess.run(["python3", "build_deploy.py"], cwd=self.root, text=True, capture_output=True)

    def add_private(self):
        private = self.root / "private-downloads"
        private.mkdir()
        cfg = {"pdf_token": secrets.token_hex(32), "download_page_token": secrets.token_hex(32)}
        (private / "paths.json").write_text(json.dumps(cfg))
        (private / "608-609-cheat-sheet.pdf").write_bytes(b"%PDF-1.4 test")
        return cfg

    def test_source_contains_placeholders(self):
        source = (ROOT / "cheat-sheet" / "download.html").read_text()
        self.assertIn('href="{{CHEAT_SHEET_PDF_PATH}}"', source)
        self.assertIn("{{CHEAT_SHEET_DOWNLOAD_PAGE}}", source)

    def test_build_without_private_files(self):
        p = self.build()
        self.assertEqual(p.returncode, 0, p.stderr)
        out = self.root / "deploy"
        self.assertFalse(list(out.rglob("*.pdf")))
        page = (out / "cheat-sheet" / "download.html").read_text()
        self.assertIn("not included in this build", page)
        self.assertNotIn("{{CHEAT_SHEET_", page)

    def test_private_files_are_injected_and_ignored(self):
        cfg = self.add_private()
        p = self.build()
        self.assertEqual(p.returncode, 0, p.stderr)
        out = self.root / "deploy"
        page_name = "cheat-sheet/thanks-" + cfg["download_page_token"] + ".html"
        pdf_name = "cheat-sheet/d-" + cfg["pdf_token"] + "/608-609-cheat-sheet.pdf"
        page = (out / page_name).read_text()
        self.assertEqual(re.search(r'class="btn primary" href="([^"]+)"', page).group(1), "/" + pdf_name)
        self.assertEqual((out / pdf_name).read_bytes(), b"%PDF-1.4 test")
        self.assertFalse((out / "cheat-sheet" / "download.html").exists())
        self.assertFalse((out / "private-downloads").exists())
        subprocess.run(["git", "init", "-q"], cwd=self.root, check=True)
        ignored = ["private-downloads/paths.json", "private-downloads/608-609-cheat-sheet.pdf",
                   "deploy/" + page_name, "deploy/" + pdf_name]
        for name in ignored:
            result = subprocess.run(["git", "check-ignore", "-q", name], cwd=self.root)
            self.assertEqual(result.returncode, 0, "Private file is not ignored")
        for token in cfg.values():
            self.assertFalse(token in p.stdout + p.stderr, "Build output contains a private token")
            for f in out.rglob("*"):
                if f.is_file() and f not in (out / page_name, out / pdf_name):
                    self.assertFalse(token.encode() in f.read_bytes(), f"Private token found in {f.relative_to(out)}")

        shutil.rmtree(self.root / "private-downloads")
        self.assertEqual(self.build().returncode, 0)
        self.assertFalse((out / pdf_name).exists())
        self.assertFalse((out / page_name).exists())

    def test_incomplete_private_files_stop_build(self):
        self.add_private()
        (self.root / "private-downloads" / "608-609-cheat-sheet.pdf").unlink()
        self.assertNotEqual(self.build().returncode, 0)

    def test_missing_private_routes_return_404(self):
        code = r"""
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
const { onRequest } = await import(pathToFileURL(process.argv[1]).href);
const download = await (await import('node:fs/promises')).readFile('cheat-sheet/download.html','utf8');
async function call(path, method='GET', host='608fieldprep.com') {
  const get = () => {
    if (path === '/cheat-sheet/d-valid/file.pdf') return new Response('%PDF', {headers:{'Content-Type':'application/pdf'}});
    if (path === '/cheat-sheet/thanks-valid') return new Response(download, {headers:{'Content-Type':'text/html'}});
    if (path === '/cheat-sheet/thanks-valid.html') return new Response(null,{status:308,headers:{Location:'/cheat-sheet/thanks-valid'}});
    return new Response('<html>homepage</html>',{headers:{'Content-Type':'text/html'}});
  };
  return onRequest({
    request:new Request('https://'+host+path,{method}),
    next:async()=>method==='HEAD' ? new Response(null,{headers:get().headers,status:get().status}) : get(),
    env:{ASSETS:{fetch:async()=>get()}}
  });
}
for (const method of ['GET','HEAD']) {
  assert.equal((await call('/cheat-sheet/d-valid/file.pdf',method)).status,200);
  assert.equal((await call('/cheat-sheet/thanks-valid',method)).status,200);
  assert.equal((await call('/cheat-sheet/d-missing/file.pdf',method)).status,404);
  assert.equal((await call('/cheat-sheet/d-missing/',method)).status,404);
  assert.equal((await call('/cheat-sheet/thanks-missing',method)).status,404);
}
for (const name of ['restore.js', 'save-code.js']) {
  assert.equal((await call('/cheat-sheet/' + name)).status,200);
}
const pdf = await call('/cheat-sheet/d-valid/file.pdf');
assert.equal(pdf.headers.get('Cache-Control'),'private, no-store');
assert.equal((await call('/cheat-sheet/thanks-valid.html')).status,308);
assert.equal((await call('/cheat-sheet/')).status,200);
assert.equal((await call('/cheat-sheet/preview-1.png')).status,200);
assert.equal((await call('/')).status,200);
assert.equal((await call('/','GET','www.608fieldprep.com')).status,301);
"""
        p = subprocess.run(
            ["node", "--input-type=module", "-e", code, str(ROOT / "functions" / "_middleware.js")],
            cwd=ROOT, text=True, capture_output=True
        )
        self.assertEqual(p.returncode, 0, p.stderr)


    def test_restore_does_not_expose_private_download(self):
        public = (ROOT / "cheat-sheet" / "index.html").read_text()
        script = (ROOT / "cheat-sheet" / "restore.js").read_text()
        self.assertIn('id="cs-restore"', public)
        self.assertIn('src="./restore.js"', public)
        self.assertNotIn("/cheat-sheet/d-", public + script)
        self.assertIn("https://license.608fieldprep.com", script)


if __name__ == "__main__":
    unittest.main(verbosity=1)
