#!/usr/bin/env node
// Report-only dead-link check for the public URLs listed in README.md.
//
// Usage: node scripts/check-links.mjs
//
// It never edits files, sends no credentials or cookies, and uses no paid
// service or tracking. Redirects are reported as redirects, not success.
// Localhost and example URLs are skipped so no private address is probed.

import { readFileSync } from "node:fs";

const TIMEOUT_MS = 10_000;
const CONCURRENCY = 4;

function collectLinks(markdown) {
  const found = new Map();
  for (const line of markdown.split("\n")) {
    const urls = line.match(/https?:\/\/[^\s|)\]]+/g) ?? [];
    for (const raw of urls) {
      const url = raw.replace(/[.,;]+$/, "");
      let parsed;
      try {
        parsed = new URL(url);
      } catch {
        continue;
      }
      if (
        parsed.hostname === "localhost" ||
        parsed.hostname.endsWith(".example") ||
        parsed.hostname === "example.com" ||
        parsed.hostname === "example.invalid"
      ) {
        continue;
      }
      if (!found.has(url)) found.set(url, nameFor(line, url));
    }
  }
  return [...found.entries()].map(([url, name]) => ({ name, url }));
}

function nameFor(line, url) {
  const table = line.match(/^\|\s*([^|]+?)\s*\|/);
  if (table && !/^-+$/.test(table[1].trim()) && table[1].trim() !== "Tool") {
    return table[1].trim();
  }
  const link = line.match(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/);
  if (link && link[2] === url) return link[1].trim();
  const list = line.match(/^[-*]\s+([^,:]+)[,:]/);
  if (list) return list[1].trim();
  return new URL(url).hostname;
}

async function check({ name, url }) {
  const started = Date.now();
  try {
    let response = await fetch(url, {
      method: "HEAD",
      redirect: "manual",
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { "user-agent": "awesome-ai-product-tools link check" },
    });
    if (response.status === 405 || response.status === 501) {
      response = await fetch(url, {
        method: "GET",
        redirect: "manual",
        signal: AbortSignal.timeout(TIMEOUT_MS),
        headers: { "user-agent": "awesome-ai-product-tools link check" },
      });
    }
    const location = response.headers.get("location");
    const note =
      response.status >= 300 && response.status < 400
        ? `redirect to ${location ?? "unknown"}`
        : "";
    return { name, url, status: response.status, note, ms: Date.now() - started };
  } catch (error) {
    return {
      name,
      url,
      status: "error",
      note: error?.name === "TimeoutError" ? "timed out" : "request failed",
      ms: Date.now() - started,
    };
  }
}

const links = collectLinks(readFileSync("README.md", "utf8"));
const results = new Array(links.length);
let next = 0;
await Promise.all(
  Array.from({ length: Math.min(CONCURRENCY, links.length) }, async () => {
    while (next < links.length) {
      const index = next++;
      results[index] = await check(links[index]);
    }
  }),
);

console.log("| Tool | URL | Status | Note |");
console.log("|---|---|---|---|");
for (const r of results) {
  console.log(`| ${r.name} | ${r.url} | ${r.status} | ${r.note} |`);
}
const bad = results.filter(
  (r) => r.status === "error" || (typeof r.status === "number" && r.status >= 400),
);
console.log(
  `\nChecked ${results.length} public URLs: ${results.length - bad.length} reachable or redirecting, ${bad.length} failing.`,
);
process.exitCode = bad.length > 0 ? 1 : 0;
