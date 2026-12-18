import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = process.cwd();
const pages = [
  "apps/index.html",
  "apps/applytrack/index.html",
  "apps/openledger/index.html",
  "apps/pulsecheck/index.html",
];
const requiredIds = {
  "apps/applytrack/index.html": ["form", "company", "role", "status", "rows", "export"],
  "apps/openledger/index.html": ["form", "amount", "type", "date", "month", "list", "export", "importBtn"],
  "apps/pulsecheck/index.html": ["form", "name", "url", "checkAll", "list", "export"],
};
const requiredLinks = ["./applytrack/", "./openledger/", "./pulsecheck/"];
let failures = 0;

for (const relative of pages) {
  const file = path.join(root, relative);
  if (!fs.existsSync(file)) {
    console.error("Missing page:", relative);
    failures++;
    continue;
  }
  const html = fs.readFileSync(file, "utf8");
  for (const id of requiredIds[relative] || []) {
    if (!html.includes('id="' + id + '"') && !html.includes("id='" + id + "'")) {
      console.error("Missing required app control:", relative, id);
      failures++;
    }
  }
  if (relative === "apps/index.html") {
    for (const href of requiredLinks) {
      if (!html.includes('href="' + href + '"')) {
        console.error("Missing app directory link:", href);
        failures++;
      }
    }
  }
  const styles = (html.match(/<style\b/gi) || []).length;
  const styleEnds = (html.match(/<\/style>/gi) || []).length;
  if (styles !== styleEnds) {
    console.error("Unbalanced style tags:", relative);
    failures++;
  }
  for (const match of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { new vm.Script(match[1], { filename: relative }); }
    catch (error) {
      console.error("JavaScript syntax error:", relative, error.message);
      failures++;
    }
  }
  for (const match of html.matchAll(/\bhref=["']([^"'#]+)["']/gi)) {
    const href = match[1];
    if (href.includes("$" + "{") || /^(https?:|mailto:|tel:|data:|javascript:)/i.test(href)) continue;
    let target = path.resolve(path.dirname(file), decodeURIComponent(href.split(/[?#]/)[0]));
    if (href.endsWith("/") || fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, "index.html");
    if (!fs.existsSync(target)) {
      console.error("Broken local link:", relative, "->", href);
      failures++;
    }
  }
  console.log("Checked", relative);
}
if (failures) {
  console.error(\`App quality checks failed: \${failures}\`);
  process.exit(1);
}
console.log("All app quality checks passed.");
