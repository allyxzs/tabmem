// Smoke and limit tests for TabMem. Run with: node --test tests/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");

// app.js touches IndexedDB/document at load time, so extract only the pure
// helpers and evaluate them in isolation.
function loadHelpers() {
  const source = read("src/app.js");
  const names = ["domainOf", "subjectOf", "timeAgo", "isWeb", "escapeHtml", "getDuplicateUrls"];
  const chunks = [];
  for (const name of names) {
    const match = source.match(new RegExp(`(?:const ${name}=|function ${name})[^\\n]*`));
    assert.ok(match, `${name} should exist in src/app.js`);
    chunks.push(match[0]);
  }
  const sandbox = { URL };
  vm.createContext(sandbox);
  vm.runInContext(chunks.join("\n") + `\nthis.helpers = { ${names.join(", ")} };`, sandbox);
  return sandbox.helpers;
}

test("entry files exist and parse", () => {
  for (const file of ["dashboard.html", "manifest.json", "src/app.js", "src/background.js", "src/styles.css", "LICENSE"]) {
    assert.ok(existsSync(new URL(file, root)), `${file} should exist`);
  }
  execFileSync(process.execPath, ["--check", new URL("src/app.js", root).pathname]);
  execFileSync(process.execPath, ["--check", new URL("src/background.js", root).pathname]);
});

test("manifest is MV3 and requests every permission the code uses", () => {
  const manifest = JSON.parse(read("manifest.json"));
  assert.equal(manifest.manifest_version, 3);
  assert.equal(manifest.background.service_worker, "src/background.js");
  const background = read("src/background.js");
  const app = read("src/app.js");
  if (background.includes("chrome.alarms")) assert.ok(manifest.permissions.includes("alarms"));
  if (background.includes("chrome.tabGroups") || app.includes("tabGroups")) {
    assert.ok(manifest.permissions.includes("tabGroups"));
  }
  assert.ok(manifest.permissions.includes("tabs"));
  assert.ok(!manifest.host_permissions, "no broad host access: sessions stay local");
});

test("dashboard wires app.js and styles.css", () => {
  const html = read("dashboard.html");
  assert.match(html, /src\/app\.js/);
  assert.match(html, /src\/styles\.css/);
});

test("subject classification and domain extraction", () => {
  const { subjectOf, domainOf, isWeb } = loadHelpers();
  assert.equal(subjectOf({ title: "PR", url: "https://github.com/allyxzs" }), "Desenvolvimento");
  assert.equal(subjectOf({ title: "Aula", url: "https://coursera.org/learn" }), "Estudos");
  assert.equal(subjectOf({ title: "Qualquer", url: "https://example.org" }), "Pesquisa");
  assert.equal(domainOf("https://www.example.org/path"), "example.org");
  assert.equal(domainOf("not a url"), "Página");
  assert.ok(isWeb({ url: "https://example.org" }));
  assert.ok(!isWeb({ url: "chrome://extensions" }));
  assert.ok(!isWeb({}));
});

test("duplicate detection ignores fragments and non-web tabs", () => {
  const { getDuplicateUrls } = loadHelpers();
  const dup = getDuplicateUrls([
    { url: "https://a.example/#one" },
    { url: "https://a.example/#two" },
    { url: "https://b.example/" },
    { url: "chrome://extensions" },
    { url: "chrome://extensions" },
  ]);
  assert.deepEqual([...dup], ["https://a.example/"]);
});

test("escapeHtml neutralizes markup and timeAgo buckets days", () => {
  const { escapeHtml, timeAgo } = loadHelpers();
  assert.equal(escapeHtml(`<script>"x"</script>`), "&lt;script&gt;&quot;x&quot;&lt;/script&gt;");
  const now = Date.now();
  assert.equal(timeAgo(now), "Hoje");
  assert.equal(timeAgo(now - 86400000), "Ontem");
  assert.equal(timeAgo(now - 10 * 86400000), "Há 10 dias");
  assert.equal(timeAgo(0), "Sem dados");
});
