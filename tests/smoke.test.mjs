import assert from "node:assert";
import { existsSync, readFileSync } from "node:fs";
const required = [".gitignore","LICENSE","CONTRIBUTING.md","CODE_OF_CONDUCT.md","SECURITY.md","CHANGELOG.md",".env.example",".editorconfig",".prettierrc.json","eslint.config.js",".github/CODEOWNERS","scripts/check-links.mjs"];
for (const f of required) assert.ok(existsSync(f), `missing ${f}`);
const readme = readFileSync("README.md","utf8");
assert.ok(readme.includes("https://agentdesk.productbyronee.me"), "README must link the individual live app URL");
assert.ok(readme.includes("Full Executive Portfolio"), "README must keep portfolio separate");
assert.ok(!/[A-Za-z0-9._%+-]+\x40[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(readme.replace(/[^\s@]+@example\.invalid/g, "")), "no real email-shaped value in README");
// Issue #3: every Start here row carries one plain-English category.
assert.ok(readme.includes("| Tool | Category | What it does | Try it |"), "Start here table must have a Category column");
for (const category of ["Agents","Audit","ROI","Interview","Planning","Everyday"]) {
  assert.ok(readme.includes(`| ${category} |`), `Start here table must use the ${category} category`);
}
// Issue #4: preview alt text names the page and visible cards, under 200 characters.
const alts = [...readme.matchAll(/!\[([^\]]+)\]\(docs\/preview-(?:desktop|phone)\.jpg\)/g)].map((m) => m[1]);
assert.equal(alts.length, 2, "README must have desktop and phone preview images");
for (const alt of alts) {
  assert.ok(alt.includes("Awesome AI Product Tools"), "preview alt must name the page");
  assert.ok(alt.includes("AgentDesk"), "preview alt must name a visible card");
  assert.ok(alt.length < 200, `preview alt must be under 200 characters, got ${alt.length}`);
  assert.notEqual(alt, "Phone preview", "preview alt must not be generic");
}
// Issue #2: the link check is documented and report-only.
assert.ok(readme.includes("node scripts/check-links.mjs"), "README must document the link check command");
const checker = readFileSync("scripts/check-links.mjs","utf8");
assert.ok(checker.includes('redirect: "manual"'), "link check must report redirects, not follow them silently");
assert.ok(!/authorization|cookie/i.test(checker.replace(/no credentials or cookies/i, "")), "link check must send no credentials");
console.log("awesome-ai-product-tools smoke tests passed");
