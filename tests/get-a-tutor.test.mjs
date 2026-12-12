// /get-a-tutor/ keeps the short parent form above the fold, and a submit
// fires lead_created with hashed identifiers plus ChatGPT Ads attribution.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const pagePath = path.join(dist, "get-a-tutor/index.html");

if (!fs.existsSync(pagePath) || !fs.readFileSync(pagePath, "utf8").includes("assets/oai-match.js")) {
  execFileSync(process.execPath, ["build.js"], { cwd: root, stdio: "inherit" });
}

function grab(html, re) {
  const m = html.match(re);
  return m ? m[1] : "";
}
function seoHash(html) {
  const blob = [
    grab(html, /<title>(.*?)<\/title>/s),
    grab(html, /<meta name="description" content="([^"]*)"/),
    grab(html, /<link rel="canonical" href="([^"]*)"/),
    grab(html, /<meta name="robots" content="([^"]*)"/),
    grab(html, /<meta property="og:title" content="([^"]*)"/),
    grab(html, /<meta property="og:description" content="([^"]*)"/),
  ].join("\n");
  return createHash("sha256").update(blob).digest("hex");
}

const html = fs.readFileSync(pagePath, "utf8");
assert.match(html, /id="lpForm"/);
assert.match(html, /name="name"/);
assert.match(html, /name="phone"/);
assert.match(html, /name="subject"/);
assert.match(html, /name="region"/);
assert.match(html, /name="budget"/);
assert.match(html, /name="notes"/);
assert.match(html, /class="wrap lp-grid"/);
assert.match(html, /id="request"/);
assert.match(html, /Get my shortlist/);
assert.match(html, /WhatsApp us instead/);
assert.match(html, /https:\/\/wa\.me\/6593888700/);
assert.match(html, /\$0 agency fees/);
assert.match(html, /[Nn]o deposit/);
assert.match(html, /2nd lesson/);
assert.match(html, /24 hours/);
assert.match(html, /PDPA/);
assert.match(html, /53472477M/);
assert.match(html, /CvYB2sMWoyC3cNo9zg21d4/);
assert.match(html, /index,follow/);
assert.doesNotMatch(html, /noindex/);
assert.doesNotMatch(html, /free replacement/i);
assert.doesNotMatch(html, /grade guarantee/i);
assert.doesNotMatch(html, /guaranteed/i);
const hero = html.slice(html.indexOf('class="lp-hero"'), html.indexOf('class="lp-steps"'));
const formAt = hero.indexOf('id="lpForm"');
const waAt = hero.indexOf("WhatsApp us instead");
assert.ok(formAt > 0 && waAt > formAt, "the hero form sits with the WhatsApp option");

const seoRow = fs.readFileSync(path.join(root, "tests/fixtures/page-seo.tsv"), "utf8")
  .trim().split("\n").find(line => line.startsWith("get-a-tutor/index.html\t"));
assert.equal(seoHash(html), seoRow.split("\t")[1], "landing-page SEO fields changed");

const track = fs.readFileSync(path.join(root, "assets/track.js"), "utf8");
assert.match(track, /lpForm/);
assert.match(track, /lead\("form", form\)/);
assert.match(track, /notes/);
assert.match(html, /assets\/oai-match\.js/);
assert.match(html, /window\.ttOaiPixel="CvYB2sMWoyC3cNo9zg21d4"/);

console.log("✓ get-a-tutor form sits with WhatsApp and uses the shared lead_created path");
