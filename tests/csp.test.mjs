import assert from "node:assert";
import { readFileSync } from "node:fs";
import test from "node:test";

/* Live factory CSP: script-src 'self' https://auth.productbyronee.me,
   no unsafe-inline. The old inline script was blocked by that CSP, so the
   tool cards never rendered live. External scripts and styles only. */
const html = readFileSync("index.html", "utf8");
const app = readFileSync("assets/app.js", "utf8");

test("no inline script bodies, handlers or style attributes", () => {
  for (const [name, src] of [["index.html", html], ["assets/app.js", app]]) {
    assert.ok(!/<script(?![^>]*\bsrc=)[^>]*>/i.test(src), `${name} has an inline script`);
    assert.ok(!/\son\w+\s*=/i.test(src), `${name} has an inline handler`);
    assert.ok(!/\sstyle\s*=/i.test(src), `${name} has an inline style`);
    assert.ok(!/<style[\s>]/i.test(src), `${name} has a style block`);
  }
});

test("pre-paint theme script loads in head before the stylesheet", () => {
  const head = html.split("</head>")[0];
  assert.ok(head.includes('<script src="assets/theme.js"></script>'));
  assert.ok(head.indexOf("assets/theme.js") < head.indexOf("assets/styles.css"));
  assert.ok(readFileSync("assets/theme.js", "utf8").includes("prefers-color-scheme"));
});

test("footer preserved exactly and curated entries unchanged in app.js", () => {
  assert.ok(html.includes("© Ronee Medhi · "));
  assert.ok(html.includes('href="https://productbyronee.me"'));
  assert.ok(html.includes('href="https://www.linkedin.com/in/roneemedhi"'));
  for (const name of ["AgentDesk", "AI Product Audit Scorecard", "Housie Host", "TripBudget"]) {
    assert.ok(app.includes(`"${name}"`), `curated entry ${name} missing`);
  }
  assert.ok(!/razorpay|stripe|checkout/i.test(html + app), "no payment code");
});
