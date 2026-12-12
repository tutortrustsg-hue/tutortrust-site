// The 2027 parent guide must build into the existing site without changing other pages' SEO fields.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const GUIDE_PATH = "guides/psle-sec-2027-term-1-checklist/index.html";
const GUIDE_URL = "https://tutortrust.sg/guides/psle-sec-2027-term-1-checklist/";
const POST_PATH = "resources/preparing-for-secondary-1-after-posting-results/index.html";
const POST_URL = "https://tutortrust.sg/resources/preparing-for-secondary-1-after-posting-results/";

execFileSync(process.execPath, ["build.js"], { cwd: root, stdio: "inherit" });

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

const html = fs.readFileSync(path.join(dist, GUIDE_PATH), "utf8");
assert.match(html, /<button[^>]*onclick="window\.print\(\)"[^>]*>Print \/ Save as PDF<\/button>/);
assert.match(html, /@media print/);
assert.match(html, /<script type="application\/ld\+json">\{"@context":"https:\/\/schema\.org","@type":"FAQPage"/);
assert.match(html, /<script type="application\/ld\+json">\{"@context":"https:\/\/schema\.org","@type":"Article"/);
assert.match(html, new RegExp(`<link rel="canonical" href="${GUIDE_URL.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}">`));
assert.match(html, /payment only after the 2nd lesson/);
assert.match(html, /\$0 agency fees/);
assert.match(html, /no upfront deposit/);
assert.match(html, /53472477M/);
assert.match(html, /https:\/\/wa\.me\/6593888700/);
assert.match(html, /\+65 9388 8700/);
assert.match(html, /Monday 4 January 2027/);
assert.match(html, /Tuesday 5 January 2027/);
assert.match(html, /SEC/);
assert.match(html, /O-Level/);
assert.match(html, /id="guideForm"/);
assert.match(html, /name="name"/);
assert.match(html, /name="phone"/);
assert.match(html, /name="subject"/);
assert.match(html, /id="psle-catch-up"/);
assert.match(html, /id="sec-diagnostic"/);
assert.match(html, /id="study-block"/);
assert.match(html, /id="early-signs"/);
assert.match(html, /id="p5-sort"/);
assert.match(html, /<title>PSLE &amp; SEC 2027 Term 1 Catch-Up &amp; Diagnostic Checklist \(Free Singapore Parent Guide\)<\/title>/);
const description = grab(html, /<meta name="description" content="([^"]*)"/);
assert.ok(description.length <= 158, `description is ${description.length} characters`);
assert.match(description, /O-Level/);
assert.doesNotMatch(description, /…/);

const faq = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1])).find(j => j["@type"] === "FAQPage");
const article = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1])).find(j => j["@type"] === "Article");
assert.ok(faq && article);
assert.equal(faq.url, GUIDE_URL);
assert.equal(article.url, GUIDE_URL);
assert.equal(article.headline, "PSLE & SEC 2027 Term 1 Catch-Up & Diagnostic Checklist (Free Singapore Parent Guide)");
assert.ok(faq.mainEntity.length >= 5);
for (const q of faq.mainEntity) {
  assert.equal(q["@type"], "Question");
  assert.match(html, new RegExp(q.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.equal(typeof q.acceptedAnswer.text, "string");
  assert.ok(q.acceptedAnswer.text.length > 40);
}

const track = fs.readFileSync(path.join(dist, "assets/track.js"), "utf8");
assert.match(track, /\/api\/lead/);
assert.match(track, /navigator\.sendBeacon/);
assert.match(track, /guideForm/);
const sub = fs.readFileSync(path.join(dist, "assets/subpage.js"), "utf8");
assert.match(sub, /guideForm/);
assert.match(sub, /ttCaptureLead/);

const INTENT_SLUGS = [
  "psle-english-tuition",
  "psle-science-tuition",
  "primary-chinese-tuition",
  "sec-1-2-science-tuition",
  "secondary-humanities-tuition",
  "jc-gp-tuition",
  "home-tuition-tampines",
  "home-tuition-bishan",
  "home-tuition-bukit-timah",
  "home-tuition-jurong",
  "home-tuition-woodlands",
];
const INTENT_URLS = INTENT_SLUGS.map(s => `https://tutortrust.sg/${s}/`);
const INTENT_PATHS = INTENT_SLUGS.map(s => `${s}/index.html`);

const sitemap = fs.readFileSync(path.join(dist, "sitemap.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const before = fs.readFileSync(path.join(root, "tests/fixtures/sitemap-urls.txt"), "utf8").trim().split("\n");
assert.equal(before.length, 703);
assert.equal(locs.length, 717);
assert.equal(new Set(locs).size, 717);
const extra = locs.filter(u => !before.includes(u));
assert.deepEqual([...extra].sort(), [GUIDE_URL, POST_URL, "https://tutortrust.sg/get-a-tutor/", ...INTENT_URLS].sort());
for (const u of before) assert.ok(locs.includes(u), `missing previous sitemap URL ${u}`);

const home = fs.readFileSync(path.join(dist, "index.html"), "utf8");
assert.match(home, /href="guides\/psle-sec-2027-term-1-checklist\/"/);
assert.match(home, /<link rel="canonical" href="https:\/\/tutortrust\.sg\/">/);
assert.equal((home.match(/guides\/psle-sec-2027-term-1-checklist\//g) || []).length, 1);

const seoRows = fs.readFileSync(path.join(root, "tests/fixtures/page-seo.tsv"), "utf8").trim().split("\n");
assert.equal(seoRows.length, 705);
const seen = new Set();
for (const row of seoRows) {
  const [file, hash] = row.split("\t");
  seen.add(file);
  const built = fs.readFileSync(path.join(dist, file), "utf8");
  assert.equal(seoHash(built), hash, `SEO fields changed on ${file}`);
}
const builtPages = [];
(function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const abs = path.join(dir, name);
    if (fs.statSync(abs).isDirectory()) walk(abs);
    else if (name === "index.html") builtPages.push(path.relative(dist, abs));
  }
})(dist);
const added = builtPages.filter(f => !seen.has(f));
assert.deepEqual([...added].sort(), [GUIDE_PATH, POST_PATH, ...INTENT_PATHS].sort());

const banned = /\bfree replacement\b|\breplacement at no\b|\bat no extra cost\b|\bguarantee[ds]?\b|\b2-grade\b|\bgrade improvement\b/i;
for (const file of INTENT_PATHS) {
  const page = fs.readFileSync(path.join(dist, file), "utf8");
  const url = `https://tutortrust.sg/${file.replace(/index\.html$/, "")}`;
  assert.match(page, new RegExp(`<link rel="canonical" href="${url}">`));
  assert.match(page, /href="(?:\.\.\/)*get-a-tutor\/"/);
  assert.match(page, /https:\/\/wa\.me\/6593888700/);
  assert.match(page, /\+65 9388 8700/);
  assert.match(page, /53472477M/);
  assert.match(page, /\$0 agency fees/);
  assert.match(page, /no deposit/);
  assert.match(page, /after the 2nd lesson/);
  assert.match(page, /id="faq"/);
  assert.doesNotMatch(page, banned, file);
  const desc = grab(page, /<meta name="description" content="([^"]*)"/);
  assert.ok(desc.length > 40 && desc.length <= 158, `${file} description is ${desc.length} characters`);
  const faq = [...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1])).find(j => j["@type"] === "FAQPage");
  assert.ok(faq, `${file} missing FAQPage`);
  assert.ok(faq.mainEntity.length >= 5, file);
  for (const q of faq.mainEntity) {
    assert.equal(q["@type"], "Question");
    assert.match(page, new RegExp(q.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    assert.equal(typeof q.acceptedAnswer.text, "string");
    assert.ok(q.acceptedAnswer.text.length > 40, q.name);
    assert.doesNotMatch(q.acceptedAnswer.text, banned);
  }
  assert.match(page, /\$\d+–\$\d+/);
}
const tampines = fs.readFileSync(path.join(dist, "tutors/locations/tampines/index.html"), "utf8");
assert.match(tampines, /href="\.\.\/\.\.\/\.\.\/home-tuition-tampines\/"/);
const jurongEast = fs.readFileSync(path.join(dist, "tutors/locations/jurong-east/index.html"), "utf8");
assert.match(jurongEast, /href="\.\.\/\.\.\/\.\.\/home-tuition-jurong\/"/);
assert.match(home, /href="psle-english-tuition\/"/);
assert.match(home, /href="home-tuition-woodlands\/"/);
const llms = fs.readFileSync(path.join(dist, "llms.txt"), "utf8");
for (const slug of INTENT_SLUGS) assert.match(llms, new RegExp(`https://tutortrust\\.sg/${slug}/`));
assert.doesNotMatch(llms, /free replacement/i);
assert.doesNotMatch(llms, /2-grade/i);

function sha(file) { return createHash("sha256").update(fs.readFileSync(file)).digest("hex"); }
assert.equal(sha(path.join(dist, "robots.txt")), sha(path.join(root, "robots.txt")));
assert.equal(sha(path.join(dist, "robots.txt")), "0c39319c3594fd357a84015254362b7fd7abe9faf41310cd9dcda56de48afd8c");
assert.equal(sha(path.join(dist, "_redirects")), "7386c8cb33689e5ae297045cacfbad3be70d440bdefc6ada0bd94f191da4d4e4");
assert.doesNotMatch(fs.readFileSync(path.join(dist, "_redirects"), "utf8"), /psle-sec-2027-term-1-checklist/);

console.log("✓ 2027 parent guide builds, and the 11 subject and neighbourhood guides are in the sitemap");
