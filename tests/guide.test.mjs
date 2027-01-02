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
const MAGNETS = [
  ["guides/psle-2027-parent-study-plan/index.html", "https://tutortrust.sg/guides/psle-2027-parent-study-plan/", "PSLE 2027 Parent Study Plan"],
  ["guides/sec-1-transition-parent-toolkit/index.html", "https://tutortrust.sg/guides/sec-1-transition-parent-toolkit/", "Sec 1 Transition Toolkit"],
  ["guides/sec-o-level-2027-parent-checklist/index.html", "https://tutortrust.sg/guides/sec-o-level-2027-parent-checklist/", "SEC and O-Level 2027 Parent Checklist"],
];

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
assert.match(html, /<title>PSLE &amp; SEC 2027 Term 1 Checklist \| Free Singapore Parent Guide<\/title>/);
assert.match(html, /<h1[^>]*>PSLE &amp; SEC 2027 Term 1 Catch-Up &amp; Diagnostic Checklist/);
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
  "psle-math-tuition",
  "primary-chinese-tuition",
  "sec-1-2-science-tuition",
  "sec-emath-amath-tuition",
  "secondary-science-tuition",
  "secondary-humanities-tuition",
  "jc-gp-tuition",
  "jc-h2-math-chemistry-tuition",
  "home-tuition-tampines",
  "home-tuition-bishan",
  "home-tuition-bishan-toa-payoh",
  "home-tuition-bukit-timah",
  "home-tuition-bukit-timah-clementi",
  "home-tuition-jurong",
  "home-tuition-tampines-pasir-ris",
  "home-tuition-punggol-sengkang",
  "home-tuition-woodlands",
  "home-tuition-woodlands-yishun",
  "tuition",
];
const INTENT_URLS = INTENT_SLUGS.map(s => `https://tutortrust.sg/${s}/`);
const INTENT_PATHS = INTENT_SLUGS.map(s => `${s}/index.html`);

const sitemap = fs.readFileSync(path.join(dist, "sitemap.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const before = fs.readFileSync(path.join(root, "tests/fixtures/sitemap-urls.txt"), "utf8").trim().split("\n");
assert.equal(before.length, 704);
const NEW_NOTE_URLS = ["https://tutortrust.sg/resources/sec-3-4-social-studies/", "https://tutortrust.sg/resources/sec-3-4-social-studies/source-based-case-study/", "https://tutortrust.sg/resources/sec-3-4-social-studies/structured-response-questions/", "https://tutortrust.sg/resources/sec-3-4-social-studies/citizenship-and-governance/", "https://tutortrust.sg/resources/sec-3-4-social-studies/living-in-a-diverse-society/", "https://tutortrust.sg/resources/sec-3-4-social-studies/being-part-of-a-globalised-world/", "https://tutortrust.sg/resources/sec-3-4-poa/", "https://tutortrust.sg/resources/sec-3-4-poa/accounting-equation-double-entry/", "https://tutortrust.sg/resources/sec-3-4-poa/ledger-trial-balance/", "https://tutortrust.sg/resources/sec-3-4-poa/financial-statements/", "https://tutortrust.sg/resources/sec-3-4-poa/adjustments/", "https://tutortrust.sg/resources/sec-3-4-poa/bank-reconciliation-errors/", "https://tutortrust.sg/resources/sec-3-4-poa/ratio-analysis/", "https://tutortrust.sg/resources/sec-3-4-geography/", "https://tutortrust.sg/resources/sec-3-4-geography/plate-tectonics/", "https://tutortrust.sg/resources/sec-3-4-geography/earthquakes-volcanoes/", "https://tutortrust.sg/resources/sec-3-4-geography/weather-and-climate/", "https://tutortrust.sg/resources/sec-3-4-geography/climate-change/", "https://tutortrust.sg/resources/sec-3-4-geography/tourism/", "https://tutortrust.sg/resources/sec-3-4-geography/geographical-investigation/", "https://tutortrust.sg/resources/sec-3-4-literature/", "https://tutortrust.sg/resources/sec-3-4-literature/literary-devices/", "https://tutortrust.sg/resources/sec-3-4-literature/unseen-poetry/", "https://tutortrust.sg/resources/sec-3-4-literature/prose-analysis/", "https://tutortrust.sg/resources/sec-3-4-literature/drama/", "https://tutortrust.sg/resources/sec-3-4-literature/writing-literature-essay/", "https://tutortrust.sg/resources/sec-chinese/", "https://tutortrust.sg/resources/sec-chinese/secondary-chinese-strategy/", "https://tutortrust.sg/resources/sec-chinese/composition-narrative-argumentative/", "https://tutortrust.sg/resources/sec-chinese/email-practical-writing/", "https://tutortrust.sg/resources/sec-chinese/comprehension-techniques/", "https://tutortrust.sg/resources/sec-chinese/oral-reading-conversation/", "https://tutortrust.sg/resources/sec-malay/", "https://tutortrust.sg/resources/sec-malay/secondary-malay-strategy/", "https://tutortrust.sg/resources/sec-malay/karangan-structure/", "https://tutortrust.sg/resources/sec-malay/email-writing/", "https://tutortrust.sg/resources/sec-malay/kefahaman/", "https://tutortrust.sg/resources/sec-malay/lisan/", "https://tutortrust.sg/resources/sec-tamil/", "https://tutortrust.sg/resources/sec-tamil/secondary-tamil-strategy/", "https://tutortrust.sg/resources/sec-tamil/katturai-structure/", "https://tutortrust.sg/resources/sec-tamil/email-writing/", "https://tutortrust.sg/resources/sec-tamil/karuththarithal/", "https://tutortrust.sg/resources/sec-tamil/vaaimozhi/", "https://tutortrust.sg/resources/jc-geography/", "https://tutortrust.sg/resources/jc-geography/essay-data-response-skills/", "https://tutortrust.sg/resources/jc-geography/tropical-climates-landforms/", "https://tutortrust.sg/resources/jc-geography/drainage-basins-hydrology/", "https://tutortrust.sg/resources/jc-geography/global-production-development/", "https://tutortrust.sg/resources/jc-geography/urbanisation-sustainable-cities/", "https://tutortrust.sg/resources/jc-literature/", "https://tutortrust.sg/resources/jc-literature/close-critical-reading/", "https://tutortrust.sg/resources/jc-literature/unseen-analysis/", "https://tutortrust.sg/resources/jc-literature/comparing-texts/", "https://tutortrust.sg/resources/jc-literature/context-critical-perspectives/", "https://tutortrust.sg/resources/jc-literature/a-level-essay/"];
const LATER = ["resources/a-level-results-2027-release-date/", "holiday-crash-courses/", "talks/psle-2027-plan/", "refer-a-friend/", "tuition-jobs/", "moe-teacher-tuition-jobs/", "ex-moe-teacher-tutor/", "reports/singapore-study-trends-december-2026/", "resources/o-level-results-2027-jae-guide/", "online-tuition/", "maths-tuition/", "english-tuition/", "chinese-tuition/", "science-tuition/", "malay-tuition/", "tamil-tuition/", "aeis-tuition/", "resources/primary-practice-papers/p5-chinese/", "ip-tuition/", "secondary-chemistry-tuition/", "secondary-physics-tuition/", "secondary-biology-tuition/", "psle-chinese-power-pack/", "authors/cassandra/", "authors/kevin/", "authors/rachel/", "psle-maths-power-pack/", "psle-science-power-pack/", "psle-english-power-pack/", "power-packs/", "learn/p1-maths/length/", "learn/p1-maths/money/", "learn/p1-maths/time/", "learn/p1-maths/numbers-to-100/", "learn/p1-maths/ordinal-numbers/", "resources/primary-practice-papers/", "resources/primary-practice-papers/p5-maths/", "resources/primary-practice-papers/p5-science/", "resources/primary-practice-papers/p5-english/", "resources/primary-practice-papers/p4-maths/", "resources/primary-practice-papers/p4-science/", "resources/primary-practice-papers/p4-english/", "resources/primary-practice-papers/p3-maths/", "resources/primary-practice-papers/p3-science/", "resources/primary-practice-papers/p3-english/", "learn/practice/", ...["p3", "p4", "p5", "p6"].flatMap(l => ["maths", "science", "english", "chinese"].map(s => `learn/practice/${l}-${s}/`))];
// One page per secondary school and JC, plus the two hubs (slugs made the same way as tools/build-schools.js)
{
  const slug = n => n.toLowerCase().replace(/['’.]/g, "").replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const rd = f => JSON.parse(fs.readFileSync(path.join(root, "content/settings", f), "utf8"));
  LATER.push("secondary-schools/", "junior-colleges/", ...rd("cut-off-points.json").schools.map(s => `secondary-schools/${slug(s.name)}/`), ...rd("jc-cut-off-points.json").colleges.map(c => `junior-colleges/${slug(c.name)}/`));
}
assert.equal(locs.length, 879 + LATER.length);
assert.equal(new Set(locs).size, 879 + LATER.length);
const extra = locs.filter(u => !before.includes(u));
assert.deepEqual([...extra].sort(), [GUIDE_URL, POST_URL, "https://tutortrust.sg/get-a-tutor/", ...MAGNETS.map(([, url]) => url), ...INTENT_URLS, ...NEW_NOTE_URLS, "https://tutortrust.sg/learn/", "https://tutortrust.sg/learn/p1-english/", "https://tutortrust.sg/learn/p1-english/short-e/", "https://tutortrust.sg/tutors/arushi/", "https://tutortrust.sg/learn/p1-english/short-i/", "https://tutortrust.sg/learn/p1-english/short-o/", "https://tutortrust.sg/learn/p1-maths/", "https://tutortrust.sg/learn/p1-maths/addition/", "https://tutortrust.sg/learn/p1-science/", "https://tutortrust.sg/learn/p1-science/five-senses/", "https://tutortrust.sg/learn/p1-maths/subtraction/", "https://tutortrust.sg/learn/p1-maths/numbers-to-20/", "https://tutortrust.sg/learn/p1-maths/shapes/", "https://tutortrust.sg/learn/p1-chinese/", "https://tutortrust.sg/resources/when-to-start-sec-1-tuition/", "https://tutortrust.sg/resources/how-to-appeal-secondary-school-posting/", "https://tutortrust.sg/resources/psle-science-open-ended-questions-experimental-design/", "https://tutortrust.sg/resources/psle-english-composition-comprehension-oral-guide/", "https://tutortrust.sg/resources/sec-humanities-social-studies-geography-history-guide/", "https://tutortrust.sg/resources/jc-general-paper-essay-comprehension-application-question-guide/", "https://tutortrust.sg/resources/secondary-chinese-higher-chinese-sec-1-guide/", "https://tutortrust.sg/resources/sec-1-maths-practice-papers/", "https://tutortrust.sg/resources/sec-1-maths-practice-papers/g1/", "https://tutortrust.sg/resources/sec-1-maths-practice-papers/g2/", "https://tutortrust.sg/resources/sec-1-maths-practice-papers/g3/", "https://tutortrust.sg/resources/practice-papers/", "https://tutortrust.sg/resources/sec-2-maths-practice-papers/", "https://tutortrust.sg/resources/sec-2-maths-practice-papers/g1/", "https://tutortrust.sg/resources/sec-2-maths-practice-papers/g2/", "https://tutortrust.sg/resources/sec-2-maths-practice-papers/g3/", "https://tutortrust.sg/resources/sec-3-maths-practice-papers/", "https://tutortrust.sg/resources/sec-3-maths-practice-papers/g1/", "https://tutortrust.sg/resources/sec-3-maths-practice-papers/g2/", "https://tutortrust.sg/resources/sec-3-maths-practice-papers/g3/", "https://tutortrust.sg/resources/sec-3-maths-practice-papers/a-maths/", "https://tutortrust.sg/resources/sec-4-maths-practice-papers/", "https://tutortrust.sg/resources/sec-4-maths-practice-papers/g1/", "https://tutortrust.sg/resources/sec-4-maths-practice-papers/g2/", "https://tutortrust.sg/resources/sec-4-maths-practice-papers/g3/", "https://tutortrust.sg/resources/sec-4-maths-practice-papers/a-maths/", "https://tutortrust.sg/resources/english-practice-papers/", "https://tutortrust.sg/resources/english-practice-papers/sec-1/", "https://tutortrust.sg/resources/english-practice-papers/sec-2/", "https://tutortrust.sg/resources/english-practice-papers/sec-3/", "https://tutortrust.sg/resources/english-practice-papers/sec-4/", "https://tutortrust.sg/resources/sec-4-science-practice-papers/", "https://tutortrust.sg/resources/sec-4-science-practice-papers/physics/", "https://tutortrust.sg/resources/sec-4-science-practice-papers/chemistry/", "https://tutortrust.sg/resources/sec-4-science-practice-papers/biology/", "https://tutortrust.sg/resources/sec-4-science-practice-papers/combined-physics-chemistry/", "https://tutortrust.sg/resources/sec-4-science-practice-papers/combined-chemistry-biology/", "https://tutortrust.sg/resources/sec-3-science-practice-papers/", "https://tutortrust.sg/resources/sec-3-science-practice-papers/physics/", "https://tutortrust.sg/resources/sec-3-science-practice-papers/chemistry/", "https://tutortrust.sg/resources/sec-3-science-practice-papers/biology/", "https://tutortrust.sg/resources/sec-3-science-practice-papers/combined-physics-chemistry/", "https://tutortrust.sg/resources/sec-3-science-practice-papers/combined-chemistry-biology/", "https://tutortrust.sg/resources/lower-sec-science-practice-papers/", "https://tutortrust.sg/resources/lower-sec-science-practice-papers/sec-1/", "https://tutortrust.sg/resources/lower-sec-science-practice-papers/sec-2/", "https://tutortrust.sg/resources/chinese-practice-papers/", "https://tutortrust.sg/resources/chinese-practice-papers/sec-1/", "https://tutortrust.sg/resources/chinese-practice-papers/sec-2/", "https://tutortrust.sg/resources/chinese-practice-papers/sec-3/", "https://tutortrust.sg/resources/chinese-practice-papers/sec-4/", "https://tutortrust.sg/resources/psle-practice-papers/", "https://tutortrust.sg/resources/psle-practice-papers/maths/", "https://tutortrust.sg/resources/psle-practice-papers/science/", "https://tutortrust.sg/resources/psle-practice-papers/english/", "https://tutortrust.sg/psle-score-calculator/", "https://tutortrust.sg/secondary-school-cut-off-points/", "https://tutortrust.sg/l1r5-calculator/", "https://tutortrust.sg/jc-cut-off-points/", "https://tutortrust.sg/free-tools/", "https://tutortrust.sg/school-calendar-2027/", "https://tutortrust.sg/resources/home-vs-online-tuition-singapore/", "https://tutortrust.sg/resources/how-many-hours-of-tuition-per-week/", "https://tutortrust.sg/resources/group-vs-one-to-one-tuition-singapore/", "https://tutortrust.sg/resources/how-to-become-a-home-tutor-singapore/", "https://tutortrust.sg/resources/home-tutor-rates-guide-for-tutors/", "https://tutortrust.sg/resources/dsa-sec-guide-singapore/", "https://tutortrust.sg/resources/p1-registration-guide-singapore/", "https://tutortrust.sg/free-revision-planner/", "https://tutortrust.sg/resources/psle-maths-common-mistakes/", "https://tutortrust.sg/resources/psle-science-common-mistakes/", "https://tutortrust.sg/resources/psle-english-common-mistakes/", "https://tutortrust.sg/resources/a-math-common-mistakes/", "https://tutortrust.sg/resources/psle-practice-papers/chinese/", "https://tutortrust.sg/resources/jc-practice-papers/", "https://tutortrust.sg/resources/jc-practice-papers/h2-maths/", "https://tutortrust.sg/resources/jc-practice-papers/gp/", "https://tutortrust.sg/resources/jc-practice-papers/h2-economics/", ...LATER.map(p => "https://tutortrust.sg/" + p)].sort());
for (const u of before) assert.ok(locs.includes(u), `missing previous sitemap URL ${u}`);

const home = fs.readFileSync(path.join(dist, "index.html"), "utf8");
assert.match(home, /href="guides\/psle-sec-2027-term-1-checklist\/"/);
assert.match(home, /<link rel="canonical" href="https:\/\/tutortrust\.sg\/">/);
assert.equal((home.match(/guides\/psle-sec-2027-term-1-checklist\//g) || []).length, 1);

const seoRows = fs.readFileSync(path.join(root, "tests/fixtures/page-seo.tsv"), "utf8").trim().split("\n");
assert.equal(seoRows.length, 706);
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
const NEW_NOTE_PATHS = NEW_NOTE_URLS.map(u => u.replace("https://tutortrust.sg/", "") + "index.html");
assert.deepEqual([...added].sort(), [GUIDE_PATH, POST_PATH, ...MAGNETS.map(([file]) => file), ...INTENT_PATHS, ...NEW_NOTE_PATHS, "learn/index.html", "learn/p1-english/index.html", "learn/p1-english/play/index.html", "learn/p1-english/short-e/index.html", "learn/p1-english/short-e/play/index.html", "tutors/arushi/index.html", "learn/p1-english/short-i/index.html", "learn/p1-english/short-i/play/index.html", "learn/p1-english/short-o/index.html", "learn/p1-english/short-o/play/index.html", "learn/p1-maths/index.html", "learn/p1-maths/play/index.html", "learn/p1-maths/addition/index.html", "learn/p1-maths/addition/play/index.html", "learn/p1-science/index.html", "learn/p1-science/play/index.html", "learn/p1-science/five-senses/index.html", "learn/p1-science/five-senses/play/index.html", "learn/p1-maths/subtraction/index.html", "learn/p1-maths/subtraction/play/index.html", "learn/p1-maths/numbers-to-20/index.html", "learn/p1-maths/numbers-to-20/play/index.html", "learn/p1-maths/shapes/index.html", "learn/p1-maths/shapes/play/index.html", "psle-maths-power-pack/thank-you/index.html", "psle-science-power-pack/thank-you/index.html", "psle-english-power-pack/thank-you/index.html", "psle-chinese-power-pack/thank-you/index.html", "homework-help/index.html", "learn/p1-maths/length/play/index.html", "learn/p1-maths/money/play/index.html", "learn/p1-maths/time/play/index.html", "learn/p1-maths/numbers-to-100/play/index.html", "learn/p1-maths/ordinal-numbers/play/index.html", "learn/p1-chinese/index.html", "learn/p1-chinese/play/index.html", "resources/when-to-start-sec-1-tuition/index.html", "resources/how-to-appeal-secondary-school-posting/index.html", "resources/psle-science-open-ended-questions-experimental-design/index.html", "resources/psle-english-composition-comprehension-oral-guide/index.html", "resources/sec-humanities-social-studies-geography-history-guide/index.html", "resources/jc-general-paper-essay-comprehension-application-question-guide/index.html", "resources/secondary-chinese-higher-chinese-sec-1-guide/index.html", "resources/sec-1-maths-practice-papers/index.html", "resources/sec-1-maths-practice-papers/g1/index.html", "resources/sec-1-maths-practice-papers/g2/index.html", "resources/sec-1-maths-practice-papers/g3/index.html", "resources/practice-papers/index.html", "resources/sec-2-maths-practice-papers/index.html", "resources/sec-2-maths-practice-papers/g1/index.html", "resources/sec-2-maths-practice-papers/g2/index.html", "resources/sec-2-maths-practice-papers/g3/index.html", "resources/sec-3-maths-practice-papers/index.html", "resources/sec-3-maths-practice-papers/g1/index.html", "resources/sec-3-maths-practice-papers/g2/index.html", "resources/sec-3-maths-practice-papers/g3/index.html", "resources/sec-3-maths-practice-papers/a-maths/index.html", "resources/sec-4-maths-practice-papers/index.html", "resources/sec-4-maths-practice-papers/g1/index.html", "resources/sec-4-maths-practice-papers/g2/index.html", "resources/sec-4-maths-practice-papers/g3/index.html", "resources/sec-4-maths-practice-papers/a-maths/index.html", "resources/english-practice-papers/index.html", "resources/english-practice-papers/sec-1/index.html", "resources/english-practice-papers/sec-2/index.html", "resources/english-practice-papers/sec-3/index.html", "resources/english-practice-papers/sec-4/index.html", "resources/sec-4-science-practice-papers/index.html", "resources/sec-4-science-practice-papers/physics/index.html", "resources/sec-4-science-practice-papers/chemistry/index.html", "resources/sec-4-science-practice-papers/biology/index.html", "resources/sec-4-science-practice-papers/combined-physics-chemistry/index.html", "resources/sec-4-science-practice-papers/combined-chemistry-biology/index.html", "resources/sec-3-science-practice-papers/index.html", "resources/sec-3-science-practice-papers/physics/index.html", "resources/sec-3-science-practice-papers/chemistry/index.html", "resources/sec-3-science-practice-papers/biology/index.html", "resources/sec-3-science-practice-papers/combined-physics-chemistry/index.html", "resources/sec-3-science-practice-papers/combined-chemistry-biology/index.html", "resources/lower-sec-science-practice-papers/index.html", "resources/lower-sec-science-practice-papers/sec-1/index.html", "resources/lower-sec-science-practice-papers/sec-2/index.html", "resources/chinese-practice-papers/index.html", "resources/chinese-practice-papers/sec-1/index.html", "resources/chinese-practice-papers/sec-2/index.html", "resources/chinese-practice-papers/sec-3/index.html", "resources/chinese-practice-papers/sec-4/index.html", "resources/psle-practice-papers/index.html", "resources/psle-practice-papers/maths/index.html", "resources/psle-practice-papers/science/index.html", "resources/psle-practice-papers/english/index.html", "psle-score-calculator/index.html", "secondary-school-cut-off-points/index.html", "l1r5-calculator/index.html", "jc-cut-off-points/index.html", "free-tools/index.html", "school-calendar-2027/index.html", "resources/home-vs-online-tuition-singapore/index.html", "resources/how-many-hours-of-tuition-per-week/index.html", "resources/group-vs-one-to-one-tuition-singapore/index.html", "resources/how-to-become-a-home-tutor-singapore/index.html", "resources/home-tutor-rates-guide-for-tutors/index.html", "resources/dsa-sec-guide-singapore/index.html", "resources/p1-registration-guide-singapore/index.html", "free-revision-planner/index.html", "resources/psle-maths-common-mistakes/index.html", "resources/psle-science-common-mistakes/index.html", "resources/psle-english-common-mistakes/index.html", "resources/a-math-common-mistakes/index.html", "resources/psle-practice-papers/chinese/index.html", "resources/jc-practice-papers/index.html", "resources/jc-practice-papers/h2-maths/index.html", "resources/jc-practice-papers/gp/index.html", "resources/jc-practice-papers/h2-economics/index.html", ...LATER.map(p => p + "index.html"), "learn/practice/report/index.html"].sort());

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

for (const [file, url, guideName] of MAGNETS) {
  const pageHtml = fs.readFileSync(path.join(dist, file), "utf8");
  assert.match(pageHtml, /<button[^>]*onclick="window\.print\(\)"[^>]*>Print \/ Save as PDF<\/button>/);
  assert.match(pageHtml, new RegExp(`<link rel="canonical" href="${url.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}">`));
  assert.match(pageHtml, /data-netlify="true"/);
  assert.match(pageHtml, /netlify-honeypot="bot-field"/);
  assert.match(pageHtml, /name="parent-guide"/);
  assert.match(pageHtml, /name="form-name" value="parent-guide"/);
  assert.match(pageHtml, /name="bot-field"/);
  assert.match(pageHtml, /name="name"/);
  assert.match(pageHtml, /name="email"/);
  assert.match(pageHtml, /name="level"/);
  assert.match(pageHtml, new RegExp(`name="guide" value="${guideName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`));
  assert.match(pageHtml, /id="parentMagnet"/);
  assert.doesNotMatch(pageHtml, /id="guideForm"/);
  assert.match(pageHtml, /get-a-tutor\//);
  assert.match(pageHtml, /https:\/\/wa\.me\/6593888700/);
  assert.match(pageHtml, /\+65 9388 8700/);
  assert.match(pageHtml, /\$0 agency fees/);
  assert.match(pageHtml, /no deposit/);
  assert.match(pageHtml, /hourly rate/);
  assert.match(pageHtml, /2nd lesson/);
  assert.match(pageHtml, /background-checked/);
  assert.match(pageHtml, /usually within 24 hours/);
  assert.match(pageHtml, /53472477M/);
  assert.match(pageHtml, /tutortrust\.sg/);
  assert.match(pageHtml, /PDPA/);
  assert.match(pageHtml, /id="english"/);
  assert.match(pageHtml, /id="mother-tongue"/);
  assert.match(pageHtml, /id="maths"/);
  assert.match(pageHtml, /id="wa1"/);
  assert.match(pageHtml, /<script type="application\/ld\+json">\{"@context":"https:\/\/schema\.org","@type":"FAQPage"/);
  const pageFaq = [...pageHtml.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1])).find(j => j["@type"] === "FAQPage");
  assert.equal(pageFaq.url, url);
  assert.ok(pageFaq.mainEntity.length >= 5);
  for (const q of pageFaq.mainEntity) {
    assert.equal(q["@type"], "Question");
    assert.equal(q.acceptedAnswer["@type"], "Answer");
    assert.match(pageHtml, new RegExp(q.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    assert.ok(q.acceptedAnswer.text.length > 40);
  }
  const pageDesc = grab(pageHtml, /<meta name="description" content="([^"]*)"/);
  assert.ok(pageDesc.length <= 158, `${file} description is ${pageDesc.length} characters`);
  assert.doesNotMatch(pageDesc, /…/);
  assert.doesNotMatch(pageHtml, /free replacement/i);
  assert.doesNotMatch(pageHtml, /guarantee/i);
  assert.doesNotMatch(pageHtml, /2-grade/i);
  assert.doesNotMatch(pageHtml, /grade improvement/i);
  const subjects = pageHtml.match(/<article class="pg-subject"/g) || [];
  assert.ok(subjects.length >= 4, `${file} should keep subjects side by side`);
}
const psle = fs.readFileSync(path.join(dist, MAGNETS[0][0]), "utf8");
assert.match(psle, /id="science"/);
assert.match(psle, /Achievement Level/);
const sec1 = fs.readFileSync(path.join(dist, MAGNETS[1][0]), "utf8");
assert.match(sec1, /id="science"/);
assert.match(sec1, /id="humanities"/);
assert.match(sec1, /id="sbb"/);
assert.match(sec1, /G1/);
const sec = fs.readFileSync(path.join(dist, MAGNETS[2][0]), "utf8");
assert.match(sec, /id="sciences"/);
assert.match(sec, /id="humanities"/);
assert.match(sec, /id="sec-framework"/);
assert.match(sec, /E-Math/);
assert.match(sec, /A-Math/);
assert.match(sec, /O-Level/);

const blog = fs.readFileSync(path.join(dist, "blog/index.html"), "utf8");
for (const [, url] of MAGNETS) {
  const rel = url.replace("https://tutortrust.sg/", "");
  assert.match(blog, new RegExp(rel.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
}
assert.match(html, /guides\/psle-2027-parent-study-plan\//);
assert.match(html, /guides\/sec-1-transition-parent-toolkit\//);
assert.match(html, /guides\/sec-o-level-2027-parent-checklist\//);

const nurture = fs.readFileSync(path.join(root, "docs/parent-lead-magnet-nurture-emails.md"), "utf8");
assert.match(nurture, /Day 0/);
assert.match(nurture, /Day 4/);
assert.match(nurture, /Day 10/);
assert.match(nurture, /English/);
assert.match(nurture, /Science/);
assert.match(nurture, /Mother Tongue/);
assert.match(nurture, /Maths/);
assert.doesNotMatch(nurture, /free replacement/i);
assert.doesNotMatch(nurture, /guarantee/i);

function sha(file) { return createHash("sha256").update(fs.readFileSync(file)).digest("hex"); }
assert.equal(sha(path.join(dist, "robots.txt")), sha(path.join(root, "robots.txt")));
assert.equal(sha(path.join(dist, "robots.txt")), "0c39319c3594fd357a84015254362b7fd7abe9faf41310cd9dcda56de48afd8c");
assert.equal(sha(path.join(dist, "_redirects")), "7386c8cb33689e5ae297045cacfbad3be70d440bdefc6ada0bd94f191da4d4e4");
assert.doesNotMatch(fs.readFileSync(path.join(dist, "_redirects"), "utf8"), /psle-sec-2027-term-1-checklist/);

console.log("✓ parent guides, the get-a-tutor page, and the subject and neighbourhood guides build together");
