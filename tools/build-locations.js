/*
 * Tutor locations: /tutors/locations/ (map of Singapore with estimated tutor numbers per town)
 * and one page per residential town, e.g. /tutors/locations/sengkang/.
 * Each town page is built from real local data so no two pages read the same:
 *   - planning-area map shapes (URA Master Plan 2019, data.gov.sg)       tools/geo/planning-areas-mp2019.tsv
 *   - neighbourhoods and school-age residents (GHS 2025, SingStat)        tools/geo/population-ghs2025.json
 *   - MRT / LRT stations inside the town (LTA station exits)             tools/geo/mrt-stations.json
 *   - schools in the town (MOE General Information of Schools)           tools/geo/schools-moe.json
 *   - estimated tutor numbers (editable)                                 content/settings/locations.json
 */
"use strict";
const fs = require("fs");
const path = require("path");

module.exports = function buildLocations(h) {
  const { ROOT, OUT, BASE, esc, up, page, writeOut, crumbs, crumbLD, waLink, WA_ICON, ORG, ld } = h;
  const rd = p => fs.readFileSync(path.join(ROOT, p), "utf8");
  const J = p => JSON.parse(rd(p));
  const tc = s => s.toLowerCase().replace(/(^|[\s-])([a-z])/g, (m, a, b) => a + b.toUpperCase());
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const num = n => Number(n).toLocaleString("en-SG");
  const list = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
  const ord = n => n + (["th", "st", "nd", "rd"][(n % 100 - 20) % 10] || ["th", "st", "nd", "rd"][n % 100] || "th");

  /* ---------- data */
  const rows = rd("tools/geo/planning-areas-mp2019.tsv").trim().split("\n");
  const [, VW, VH] = rows[0].split("\t").map(Number);
  const SHAPES = rows.slice(1).map(r => { const [name, region, cx, cy, d] = r.split("\t"); return { key: name, name: tc(name), region, cx: +cx, cy: +cy, d }; });
  const POP = Object.fromEntries(J("tools/geo/population-ghs2025.json").map(([n, p, k, sz]) => [n.toUpperCase(), { pop: p, kids: k, subzones: sz }]));
  const MRT = J("tools/geo/mrt-stations.json");
  const SCH = J("tools/geo/schools-moe.json");
  const SET = J("content/settings/locations.json");
  const COUNT = Object.fromEntries((SET.areas || []).filter(a => a.show !== false).map(a => [a.name.toUpperCase(), +a.tutors || 0]));
  const REGION = { "NORTH": "North", "NORTH-EAST": "North-East", "EAST": "East", "WEST": "West", "CENTRAL": "Central" };
  const REG_ORDER = ["NORTH", "NORTH-EAST", "EAST", "WEST", "CENTRAL"];

  // bounding box of each shape (paths use absolute M then relative l segments)
  for (const s of SHAPES) {
    let x = 0, y = 0, minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
    for (const [, c, a, b] of s.d.matchAll(/([Ml])(-?\d+)[ ,]?(-?\d+)/g)) {
      if (c === "M") { x = +a; y = +b; } else { x += +a; y += +b; }
      minX = Math.min(minX, x); minY = Math.min(minY, y); maxX = Math.max(maxX, x); maxY = Math.max(maxY, y);
    }
    Object.assign(s, { minX, minY, maxX, maxY });
  }
  const NUDGE = { HOUGANG: [16, 4], SERANGOON: [-10, 0], "ANG MO KIO": [-4, -4], BISHAN: [-6, 2], GEYLANG: [4, 0] };
  for (const s of SHAPES) if (NUDGE[s.key]) { s.cx += NUDGE[s.key][0]; s.cy += NUDGE[s.key][1]; }
  const AREAS = SHAPES.filter(s => COUNT[s.key] && POP[s.key]).map(s => ({ ...s, ...POP[s.key], tutors: COUNT[s.key], slug: slug(s.name),
    mrt: MRT[s.key] || [], schools: SCH[s.key] || { primary: [], secondary: [], jc: [], ip: [] } }));
  const byKey = Object.fromEntries(AREAS.map(a => [a.key, a]));
  const kidsRank = [...AREAS].sort((a, b) => b.kids - a.kids);
  const tutorRank = [...AREAS].sort((a, b) => b.tutors - a.tutors);
  const dist = (a, b) => Math.hypot(a.cx - b.cx, a.cy - b.cy);
  // neighbours: towns whose outlines come close (bounding boxes overlap/touch), nearest first
  for (const a of AREAS) {
    const pad = 8;
    a.near = AREAS.filter(b => b !== a && b.minX <= a.maxX + pad && b.maxX >= a.minX - pad && b.minY <= a.maxY + pad && b.maxY >= a.minY - pad)
      .sort((x, y) => dist(a, x) - dist(a, y)).slice(0, 6);
    if (a.near.length < 3) a.near = AREAS.filter(b => b !== a).sort((x, y) => dist(a, x) - dist(a, y)).slice(0, 4);
  }

  /* ---------- map */
  const vals = AREAS.map(a => a.tutors).sort((a, b) => a - b);
  const q = p => vals[Math.min(vals.length - 1, Math.floor(p * vals.length))];
  const BRK = [q(.2), q(.4), q(.6), q(.8)];
  const bin = n => BRK.filter(b => n >= b).length;   // 0..4
  const shortName = n => n.replace("Choa Chu Kang", "CCK").replace("Bukit ", "Bt ").replace("Marine Parade", "Marine Pde").replace("River Valley", "River Valley");
  function mapSVG(d, { current = null, viewBox = `0 0 ${VW} ${Math.round(VH * .77)}`, labels = "big", scale = 1 } = {}) {
    const nearSet = new Set(current ? current.near.map(n => n.key) : []);
    const fs1 = 12 * scale, fs2 = 10.5 * scale;
    const shapes = SHAPES.map(s => {
      const a = byKey[s.key];
      if (!a) return `<path class="lm-x" d="${s.d}"/>`;
      const cls = a === current ? "lm-p lm-cur" : `lm-p b${bin(a.tutors)}${current && !nearSet.has(a.key) ? " lm-dim" : ""}`;
      return `<a href="${up(d)}tutors/locations/${a.slug}/" aria-label="${esc(a.name)}: about ${num(a.tutors)} tutors"><path class="${cls}" d="${s.d}"><title>${esc(a.name)}: ~${num(a.tutors)} tutors</title></path></a>`;
    }).join("");
    const lab = labels === "none" ? "" : AREAS.filter(a => labels === "all" ? true : labels === "near" ? (a === current || nearSet.has(a.key)) : a.pop >= 85000).map(a =>
      `<text x="${a.cx}" y="${a.cy}" class="${a === current ? "lm-tc" : ""}"><tspan x="${a.cx}" font-size="${fs1}" font-weight="700">${esc(labels === "big" ? shortName(a.name) : a.name)}</tspan><tspan x="${a.cx}" dy="${fs1 * 1.15}" font-size="${fs2}">~${num(a.tutors)}</tspan></text>`).join("");
    return `<svg class="lmap" viewBox="${viewBox}" role="img" aria-labelledby="lmapT"><title id="lmapT">Map of Singapore showing the estimated number of Tutor Trust SG tutors in each town</title><g class="lm-shapes">${shapes}</g><g class="lm-labels" aria-hidden="true">${lab}</g></svg>`;
  }
  const legend = () => `<div class="lm-legend" aria-hidden="true"><span>Fewer tutors</span>${[0, 1, 2, 3, 4].map(i => `<i class="b${i}"></i>`).join("")}<span>More tutors</span></div>`;

  const CSS = `<style>
.loc-hero .lead{max-width:760px}.loc-how{background:#f6f9ff;border:1px solid var(--line);border-radius:18px;padding:20px 22px;align-self:start}.loc-how h3{margin:0 0 10px}.loc-how ol{margin:0;padding-left:20px;line-height:1.6}.loc-how li{margin:0 0 8px}.loc-stats{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0 0;padding:0;list-style:none}.loc-stats li{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:7px 14px;font-weight:600;font-size:.92rem}.loc-stats b{color:var(--gold)}
.lmap-card{background:#fff;border:1px solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:14px}
.lmap{width:100%;height:auto;display:block}.lmap a{outline:none}.lm-x{fill:#eef1f6;stroke:#fff;stroke-width:1.2}
.lm-p{stroke:#fff;stroke-width:1.2;transition:fill .15s,opacity .15s;cursor:pointer}.lm-p.b0{fill:#cfdaf3}.lm-p.b1{fill:#a9bde8}.lm-p.b2{fill:#7f9bd8}.lm-p.b3{fill:#4f72c0}.lm-p.b4{fill:#1f3c88}
.lm-p.lm-dim{opacity:.35}.lm-p.lm-cur{fill:var(--gold);stroke:#8a6500;stroke-width:1.6}.lmap a:hover .lm-p,.lmap a:focus .lm-p{fill:var(--gold);opacity:1}
.lm-labels text{fill:#121a33;text-anchor:middle;pointer-events:none;paint-order:stroke;stroke:#fff;stroke-width:3px;stroke-linejoin:round}
.lm-legend{display:flex;align-items:center;gap:6px;justify-content:flex-end;font-size:.8rem;color:var(--muted);margin-top:8px}.lm-legend i{width:26px;height:10px;border-radius:3px;display:inline-block}.lm-legend i.b0{background:#cfdaf3}.lm-legend i.b1{background:#a9bde8}.lm-legend i.b2{background:#7f9bd8}.lm-legend i.b3{background:#4f72c0}.lm-legend i.b4{background:#1f3c88}
.page-hero p.loc-answer{display:block!important;-webkit-line-clamp:unset!important;overflow:visible!important;cursor:auto}
.loc-note{font-size:.85rem;color:var(--muted);margin:10px 2px 0}
.loc-find{display:flex;gap:10px;align-items:center;margin:0 0 18px}.loc-find input{flex:1;min-width:0;font:inherit;padding:12px 14px;border:1px solid var(--blue-line);border-radius:12px;background:#fff}
.loc-regions{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px}
.loc-area{display:block;text-decoration:none;background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px 16px;transition:border-color .15s,box-shadow .15s}.loc-area:hover{border-color:var(--blue-line);box-shadow:var(--shadow)}
.loc-area b{display:flex;justify-content:space-between;gap:8px;font-size:1.02rem}.loc-area b span{color:var(--blue);white-space:nowrap}.loc-area small{display:block;color:var(--muted);font-size:.84rem;line-height:1.45;margin-top:4px}
.loc-reg-h{margin:26px 0 12px;font-size:1.1rem;display:flex;align-items:center;gap:10px}.loc-reg-h small{color:var(--muted);font-weight:600;font-size:.85rem}
.loc-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:28px;align-items:start}
.loc-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px;padding:0;list-style:none}.loc-chips li{background:var(--blue-soft);color:var(--blue-deep);border-radius:999px;padding:6px 12px;font-weight:600;font-size:.9rem;scroll-margin-top:90px}
.loc-chips.mrt li{background:#fff;border:1px solid var(--line);color:var(--ink)}.loc-chips.mrt li i{font-style:normal;color:var(--muted);font-weight:500}
.loc-sch{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}.loc-sch>div{background:#fff;border:1px solid var(--line);border-radius:14px;padding:16px 18px}.loc-sch h3{font-size:1rem;margin:0 0 8px}.loc-sch ul{margin:0;padding-left:18px;font-size:.93rem;line-height:1.55}.loc-sch .ipt{font-size:.72rem;font-weight:700;background:var(--gold-soft);color:#6b4e00;border-radius:6px;padding:1px 6px;margin-left:4px}
.loc-levels{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}.loc-lv{background:#fff;border:1px solid var(--line);border-radius:14px;padding:16px 18px}.loc-lv h3{font-size:1.05rem;margin:0 0 2px}.loc-lv .rt{color:var(--muted);font-size:.88rem;margin:0 0 10px}.loc-lv ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px}.loc-lv li a{display:inline-block;text-decoration:none;border:1px solid var(--blue-line);border-radius:999px;padding:4px 11px;font-size:.88rem;font-weight:600;color:var(--blue)}.loc-lv li a:hover{background:var(--blue-soft)}
.loc-near{display:flex;flex-wrap:wrap;gap:10px;list-style:none;padding:0;margin:0}.loc-near a{display:inline-flex;gap:8px;align-items:baseline;text-decoration:none;background:#fff;border:1px solid var(--line);border-radius:12px;padding:9px 14px;font-weight:700}.loc-near a small{color:var(--muted);font-weight:600}.loc-near a:hover{border-color:var(--blue-line)}
@media (max-width:900px){.loc-grid{grid-template-columns:1fr}}
@media (max-width:640px){.lm-labels{display:none}.lmap-card.zoom .lm-labels{display:block}.loc-find{flex-direction:column;align-items:stretch}.loc-stats li{font-size:.85rem}}
</style>`;

  const waArea = a => waLink(`Hi Tutor Trust SG, I'm looking for a home tutor in ${a.name}.\nMy estate / street: \nMy child's level and subject: `);
  const regionCount = r => AREAS.filter(a => a.region === r).reduce((s, a) => s + a.tutors, 0);
  const TOTAL = AREAS.reduce((s, a) => s + a.tutors, 0);
  const faqHTML = qs => `<div class="faq-list">${qs.map(([q, a]) => `<details class="faq-d"><summary>${esc(q)}</summary><div class="faq-a"><p>${a}</p></div></details>`).join("")}</div>`;
  const faqLD = qs => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: qs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.replace(/<[^>]+>/g, "") } })) });
  const callout = (d, title, text, href, label) => `<div class="callout" style="margin-top:8px"><div><h3>${title}</h3><p>${text}</p></div>
        <div class="btn-row"><a class="btn btn-wa" href="${href}" target="_blank" rel="noopener" data-cta="location">${WA_ICON}<span>${label}</span></a><a class="btn btn-outline" href="${up(d)}get-a-tutor/">Get a tutor</a><a class="btn btn-outline" href="${up(d)}contact/">Fill in request form</a></div></div>`;
  const srcFiles = ["tools/build-locations.js", "tools/geo/planning-areas-mp2019.tsv", "tools/geo/population-ghs2025.json", "tools/geo/mrt-stations.json", "tools/geo/schools-moe.json", "content/settings/locations.json"];

  const teaser = d => `${CSS}<div class="section" id="tutors-near-you">
    <div class="wrap loc-grid">
      <div>
        <span class="eyebrow">Tutors near you</span>
        <h2>Can you find a home tutor near me?</h2>
        <p class="lead">Our 35,000+ tutors live across ${AREAS.length} towns. See how many are near you, the schools they know and the MRT stations they use.</p>
        <ul class="loc-near" style="margin:18px 0">${tutorRank.slice(0, 10).map(n => `<li><a href="${up(d)}tutors/locations/${n.slug}/">${esc(n.name)} <small>~${num(n.tutors)}</small></a></li>`).join("")}</ul>
        <a class="btn btn-blue" href="${up(d)}tutors/locations/">See all ${AREAS.length} towns on the map</a>
      </div>
      <div class="lmap-card">${mapSVG(d, { labels: "none" })}${legend()}</div>
    </div>
  </div>`;
  function build() {
  /* ---------- rates from the live rate table on /tuition-rates/ */
  const ratesHTML = fs.readFileSync(path.join(OUT, "tuition-rates/index.html"), "utf8");
  const firstTable = (ratesHTML.match(/<div class="rate-wrap"><table class="rate-table">[\s\S]*?<\/table><\/div>/) || [""])[0];
  const strip = s => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();
  const RATES = [...firstTable.matchAll(/<tr><th scope="row"[^>]*>([\s\S]*?)<\/th>([\s\S]*?)<\/tr>/g)].map(m => ({ name: strip(m[1]),
    r: [...m[2].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(c => { const n = (strip(c[1]).match(/\d+(?:\.\d+)?/g) || []).map(Number); return n.length ? [n[0], n[n.length - 1]] : null; }) }));
  const rateFor = re => { const rs = RATES.filter(x => re.test(x.name)); if (!rs.length) return null;
    const lo = Math.min(...rs.flatMap(x => x.r.filter(Boolean).map(r => r[0]))), hi = Math.max(...rs.flatMap(x => x.r.filter(Boolean).map(r => r[1]))); return [lo, hi]; };
  const $ = n => "$" + (Number.isInteger(n) ? n : n.toFixed(0));
  const LEVELS = [
    { id: "primary", name: "Primary & PSLE", short: "Primary", rate: rateFor(/Primary/), page: "subjects/primary/",
      subjects: [["English", "subjects/primary/english/"], ["Maths", "subjects/primary/maths/"], ["Science", "subjects/primary/science/"], ["Chinese, Malay & Tamil", "subjects/primary/mother-tongue/"]] },
    { id: "secondary", name: "Secondary & O-Level", short: "Secondary", rate: rateFor(/Secondary/), page: "subjects/secondary/",
      subjects: [["E-Maths", "subjects/secondary/e-maths/"], ["A-Maths", "subjects/secondary/a-maths/"], ["Physics, Chemistry & Biology", "subjects/secondary/sciences/"], ["English", "subjects/secondary/english/"], ["History, Geography & Literature", "subjects/secondary/humanities/"], ["POA", "subjects/secondary/poa/"]] },
    { id: "jc", name: "JC & A-Level", short: "JC", rate: rateFor(/Junior College/), page: "subjects/jc/",
      subjects: [["H2 Maths", "subjects/jc/h2-maths/"], ["H2 Chemistry", "subjects/jc/h2-chemistry/"], ["H2 Physics", "subjects/jc/h2-physics/"], ["H2 Economics", "subjects/jc/h2-economics/"], ["General Paper", "subjects/jc/general-paper/"]] },
    { id: "kindergarten", name: "Preschool & P1 readiness", short: "Preschool", rate: rateFor(/Preschool/), page: "subjects/kindergarten/",
      subjects: [["Phonics", "subjects/kindergarten/phonics/"], ["English", "subjects/kindergarten/english/"], ["Maths", "subjects/kindergarten/maths/"], ["P1 readiness", "subjects/kindergarten/p1-readiness/"]] },
  ];
  const allRate = rateFor(/./);

  /* ---------- hub: /tutors/locations/ */
  {
    const d = 2, url = "/tutors/locations/";
    const regions = REG_ORDER.map(r => {
      const as = AREAS.filter(a => a.region === r).sort((x, y) => y.tutors - x.tutors);
      if (!as.length) return "";
      return `<h3 class="loc-reg-h" id="${slug(REGION[r])}">${REGION[r]} <small>~${num(regionCount(r))} tutors · ${as.length} towns</small></h3>
      <div class="loc-regions">${as.map(a => `<a class="loc-area" href="${a.slug}/" data-find="${esc([a.name, ...a.subzones, ...a.mrt].join(" ").toLowerCase())}"><b>${esc(a.name)}<span>~${num(a.tutors)}</span></b><small>${esc(a.subzones.slice(0, 8).join(" · "))}</small></a>`).join("")}</div>`;
    }).join("\n");
    const faqs = [
      ["Do you have home tutors near me?", `Yes. Tutor Trust SG has 35,000+ tutors spread across ${AREAS.length} towns, from ${tutorRank[0].name} (about ${num(tutorRank[0].tutors)}) and ${tutorRank[1].name} to smaller central areas like ${list(tutorRank.slice(-3).map(a => a.name))}. Pick your town above, or WhatsApp us your address and your child's level, and we will send profiles of tutors who can travel to you.`],
      ["Does home tuition cost more in some towns?", `No. Our rates are the same across Singapore. Home tuition costs about ${$(allRate[0])}–${$(allRate[1])} an hour depending on the level and the tutor type, with $0 agency fees for parents. See the full <a href="${up(d)}tuition-rates/">2027 tuition rates</a>.`],
      ["What if no tutor lives close to us?", "Most tutors travel 20 to 40 minutes for a regular student, so families in every town are usually matched within a few days. If you prefer, lessons can also be held online with the same tutor."],
      ["How are the tutor numbers on this map worked out?", `They are estimates of how many tutors in our database of 35,000+ live in or near each town, based on where Singapore residents live (Department of Statistics, General Household Survey 2025). They are rounded and updated from time to time.`],
    ];
    const main = `${CSS}
  <section class="page-hero loc-hero"><div class="wrap">
    ${crumbs(d, [["Tutors", "tutors/"], ["Tutors by location"]])}
    <span class="eyebrow">Island-wide home tuition</span>
    <h1>Find a home tutor near you in Singapore</h1>
    <p class="lead loc-answer"><b>Tutor Trust SG, a Singapore home tuition agency, sends profiles of home tutors near you, usually within 24 hours.</b> WhatsApp <a href="${waLink("Hi Tutor Trust SG, I'm looking for a home tutor near me. My estate / nearest MRT: \nMy child's level and subject: ")}" target="_blank" rel="noopener" data-cta="near-me-answer">+65 9388 8700</a> with your estate or MRT and your child's level. $0 agency fee, no deposit, and you pay only after the 2nd lesson. Home tuition costs about ${$(allRate[0])}–${$(allRate[1])} an hour, the same in every town.</p>
    <p class="lead">Tap your town on the map to see roughly how many Tutor Trust SG tutors live nearby, the schools they know and the MRT stations they use. Every town has 1-to-1 home tutors for Preschool, Primary, Secondary and JC.</p>
    <p class="lead">Neighbourhood guides: <a href="${up(d)}home-tuition-tampines/">Tampines</a>, <a href="${up(d)}home-tuition-bishan/">Bishan</a>, <a href="${up(d)}home-tuition-bukit-timah/">Bukit Timah</a>, <a href="${up(d)}home-tuition-jurong/">Jurong</a> and <a href="${up(d)}home-tuition-woodlands/">Woodlands</a>.</p>
    <p class="lead">Paired estate guides: <a href="${up(d)}home-tuition-bishan-toa-payoh/">Bishan and Toa Payoh</a>, <a href="${up(d)}home-tuition-bukit-timah-clementi/">Bukit Timah and Clementi</a>, <a href="${up(d)}home-tuition-tampines-pasir-ris/">Tampines and Pasir Ris</a>, <a href="${up(d)}home-tuition-punggol-sengkang/">Punggol and Sengkang</a>, <a href="${up(d)}home-tuition-woodlands-yishun/">Woodlands and Yishun</a>, and <a href="${up(d)}home-tuition-jurong/">Jurong East and Jurong West</a>. <a href="${up(d)}tuition/">All tuition guides</a>.</p>
    <ul class="loc-stats"><li><b>35,000+</b> tutors in ${AREAS.length} towns</li><li><b>${num(10000)}+</b> students matched</li><li><b>$0</b> agency fees for parents</li></ul>
  </div></section>
  <section class="section"><div class="wrap">
    <div class="lmap-card">${mapSVG(d)}${legend()}</div>
    <p class="loc-note">Numbers are estimates of tutors in our database who live in or near each town. Grey areas are mostly non-residential (nature reserves, industrial estates and the airport).</p>
  </div></section>
  <section class="section white" id="towns"><div class="wrap">
    <div class="section-head"><span class="eyebrow">All towns</span><h2>Home tutors by town and neighbourhood</h2>
      <p class="lead">Search for your estate or MRT station, for example Potong Pasir, Fernvale or Clementi.</p></div>
    <div class="loc-find"><input type="search" id="locFind" placeholder="Type your estate or MRT station…" aria-label="Search for your estate or MRT station" autocomplete="off"><span class="muted" id="locFindN" aria-live="polite"></span></div>
    ${regions}
  </div></section>
  <section class="section" id="faq"><div class="wrap narrow">
    <div class="section-head"><span class="eyebrow">FAQ</span><h2>Tutors near you: common questions</h2></div>
    ${faqHTML(faqs)}
  </div></section>
  <section class="section white"><div class="wrap">${callout(d, "Tell us where you live", "Send us your estate, your child's level and the subject. We'll reply with suitable tutor profiles near you, usually within 24 hours.", waLink("Hi Tutor Trust SG, I'm looking for a home tutor near me. My estate: \nLevel and subject: "), "WhatsApp us")}</div></section>
  <script>(function(){var i=document.getElementById("locFind"),n=document.getElementById("locFindN");if(!i)return;var c=[].slice.call(document.querySelectorAll(".loc-area[data-find]"));
i.addEventListener("input",function(){var v=i.value.trim().toLowerCase(),k=0;c.forEach(function(a){var on=!v||a.dataset.find.indexOf(v)>-1;a.style.display=on?"":"none";if(on)k++});
[].slice.call(document.querySelectorAll(".loc-regions")).forEach(function(g){var any=[].some.call(g.children,function(x){return x.style.display!=="none"});g.style.display=any?"":"none";g.previousElementSibling.style.display=any?"":"none"});
n.textContent=v?(k?k+" town"+(k>1?"s":"")+" found":"No match. WhatsApp us your address instead."):""})})();</script>
`;
    writeOut("tutors/locations/index.html", page({ depth: d, nav: "locations", url,
      title: "Tutor Near Me Singapore | Home Tutors by Town, $0 Agency Fee",
      desc: `Home tutors near you in all ${AREAS.length} Singapore towns. Type your estate or MRT station and get tutor profiles within 24 hours. $0 agency fee for parents.`,
      lds: [crumbLD([["Tutors", "/tutors/"], ["Tutors by location", url]]), faqLD(faqs),
        { "@context": "https://schema.org", "@type": "Service", "@id": BASE + url + "#service", name: "Home tutors near you in Singapore", serviceType: "Home tuition agency", url: BASE + url,
          provider: { "@id": BASE + "/#organization" }, areaServed: AREAS.map(a => ({ "@type": "Place", name: `${a.name}, Singapore` })),
          offers: { "@type": "Offer", description: "Tutor profiles usually within 24 hours. $0 agency fee and no deposit for parents; pay only after the 2nd lesson.", priceSpecification: { "@type": "UnitPriceSpecification", priceCurrency: "SGD", minPrice: allRate[0], maxPrice: allRate[1], unitText: "HOUR" } } },
        { "@context": "https://schema.org", "@type": "CollectionPage", url: BASE + url, name: "Home tutors by location in Singapore", isPartOf: { "@id": BASE + "/#website" },
          mainEntity: { "@type": "ItemList", itemListElement: AREAS.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: `${BASE}/tutors/locations/${a.slug}/`, name: `Home tutors in ${a.name}` })) } }],
      main, cms: "collections/settings/entries/locations" }), srcFiles);
  }

  /* ---------- one page per town */
  const ESTATE_GUIDE = {
    TAMPINES: ["home-tuition-tampines/", "Tampines home tuition guide"],
    BISHAN: ["home-tuition-bishan/", "Bishan home tuition guide"],
    "BUKIT TIMAH": ["home-tuition-bukit-timah/", "Bukit Timah home tuition guide"],
    WOODLANDS: ["home-tuition-woodlands/", "Woodlands home tuition guide"],
    "JURONG EAST": ["home-tuition-jurong/", "Jurong home tuition guide (East and West)"],
    "JURONG WEST": ["home-tuition-jurong/", "Jurong home tuition guide (East and West)"],
  };
  const PAIR_GUIDE = {
    BISHAN: ["home-tuition-bishan-toa-payoh/", "Bishan and Toa Payoh home tuition"],
    "TOA PAYOH": ["home-tuition-bishan-toa-payoh/", "Bishan and Toa Payoh home tuition"],
    "BUKIT TIMAH": ["home-tuition-bukit-timah-clementi/", "Bukit Timah and Clementi home tuition"],
    CLEMENTI: ["home-tuition-bukit-timah-clementi/", "Bukit Timah and Clementi home tuition"],
    TAMPINES: ["home-tuition-tampines-pasir-ris/", "Tampines and Pasir Ris home tuition"],
    "PASIR RIS": ["home-tuition-tampines-pasir-ris/", "Tampines and Pasir Ris home tuition"],
    PUNGGOL: ["home-tuition-punggol-sengkang/", "Punggol and Sengkang home tuition"],
    SENGKANG: ["home-tuition-punggol-sengkang/", "Punggol and Sengkang home tuition"],
    WOODLANDS: ["home-tuition-woodlands-yishun/", "Woodlands and Yishun home tuition"],
    YISHUN: ["home-tuition-woodlands-yishun/", "Woodlands and Yishun home tuition"],
    "JURONG EAST": ["home-tuition-jurong/", "Jurong East and Jurong West home tuition"],
    "JURONG WEST": ["home-tuition-jurong/", "Jurong East and Jurong West home tuition"],
  };
  for (const a of AREAS) {
    const d = 3, url = `/tutors/locations/${a.slug}/`;
    const S = a.schools, nP = S.primary.length, nS = S.secondary.length, nJ = S.jc.length;
    const kRank = kidsRank.indexOf(a) + 1;
    const pad = Math.max(60, (a.maxX - a.minX) * .9, (a.maxY - a.minY) * .9);
    let x0 = a.minX - pad, y0 = a.minY - pad, w = a.maxX - a.minX + pad * 2, hh = a.maxY - a.minY + pad * 2;
    if (w / hh > 1.6) { const n = w / 1.6; y0 -= (n - hh) / 2; hh = n; } else if (hh / w > 1) { const n = hh; x0 -= (n - w) / 2; w = n; }
    const zoom = Math.max(.45, Math.min(1, w / 520));
    const vb = `${Math.round(x0)} ${Math.round(y0)} ${Math.round(w)} ${Math.round(hh)}`;
    const mrtMain = a.mrt.filter(m => / MRT$/.test(m)), lrt = a.mrt.filter(m => / LRT$/.test(m));
    const subz = a.subzones.length ? a.subzones : [a.name];
    const schoolsLine = [...S.primary.slice(0, 2), ...S.secondary.slice(0, 2)];
    const ipLine = S.ip.length ? ` IP schools here include ${list(S.ip.slice(0, 3))}.` : "";
    const stationTxt = mrtMain.length ? list(mrtMain.slice(0, 4).map(m => m.replace(/ MRT$/, ""))) + ` MRT station${mrtMain.length > 1 ? "s" : ""}` : "";
    const lead = `1-to-1 home tuition in ${a.name}${a.subzones.length > 1 ? `, from ${list(a.subzones.slice(0, 3))} to ${a.subzones[a.subzones.length - 1]}` : ""}. We match your child with a tutor who lives in or travels to ${a.name} and knows the local schools, usually within 24 hours.`;

    const schoolCol = (title, arr) => arr.length ? `<div><h3>${title} <small class="muted">(${arr.length})</small></h3><ul>${arr.map(n => `<li>${esc(n)}${S.ip.includes(n) ? '<span class="ipt">IP</span>' : ""}</li>`).join("")}</ul></div>` : "";
    const levels = LEVELS.map(L => `<div class="loc-lv"><h3><a href="${up(d)}${L.page}" style="text-decoration:none;color:inherit">${L.name} tuition in ${esc(a.name)}</a></h3>
          <p class="rt">${L.rate ? `${$(L.rate[0])}–${$(L.rate[1])} per hour` : ""}${L.id === "primary" && nP ? ` · ${nP} primary schools in ${esc(a.name)}` : L.id === "secondary" && nS ? ` · ${nS} secondary schools in ${esc(a.name)}` : L.id === "jc" && nJ ? ` · ${nJ} JC${nJ > 1 ? "s" : ""} in ${esc(a.name)}` : ""}</p>
          <ul>${L.subjects.map(([n, p]) => `<li><a href="${up(d)}${p}">${n}</a></li>`).join("")}</ul></div>`).join("");

    // subject-first sections, so searches like "maths tuition in Sengkang" land on a section written for them
    const rP = LEVELS[0].rate, rS = LEVELS[1].rate, rJ = LEVELS[2].rate;
    const rng = r => r ? `${$(r[0])}–${$(r[1])}` : "";
    const pS = S.primary.slice(0, 2), sS = S.secondary.slice(0, 2);
    const atSchools = (arr, lvl) => arr.length ? ` for students at ${list(arr)} and other ${lvl} schools in ${a.name}` : "";
    const SUBJECTS = [
      { id: "maths-tuition", h: "Maths", cta: "Maths", txt: `Our maths tutors in ${a.name} teach Primary Maths for the PSLE (model drawing and heuristics)${atSchools(pS, "primary")}, Secondary E-Maths and A-Maths for the SEC exams${atSchools(sS, "secondary")}, and JC H2 Maths.`,
        rates: [["Primary", rP], ["Secondary", rS], ["JC", rJ]],         links: [["Primary Maths", "subjects/primary/maths/"], ["E-Maths", "subjects/secondary/e-maths/"], ["A-Maths", "subjects/secondary/a-maths/"], ["H2 Maths", "subjects/jc/h2-maths/"]] },
      { id: "english-tuition", h: "English", cta: "English", txt: `English tutors in ${a.name} work on composition, comprehension and oral for the PSLE, situational and continuous writing for the SEC, and General Paper essays for JC students.`,
        rates: [["Primary", rP], ["Secondary", rS], ["JC", rJ]], links: [["PSLE English", "psle-english-tuition/"], ["Primary English", "subjects/primary/english/"], ["Secondary English", "subjects/secondary/english/"], ["JC General Paper", "jc-gp-tuition/"]] },
      { id: "science-tuition", h: "Science", cta: "Science", txt: `Science tutors in ${a.name} cover PSLE Science (answering techniques and keywords), lower secondary Science at G1, G2 or G3, upper secondary Physics, Chemistry and Biology, and JC H2 sciences, using past papers from schools like ${list([...pS.slice(0, 1), ...sS.slice(0, 1)].filter(Boolean)) || "yours"}.`,
        rates: [["Primary", rP], ["Secondary", rS], ["JC", rJ]], links: [["PSLE Science", "psle-science-tuition/"], ["Sec 1–2 Science", "sec-1-2-science-tuition/"], ["Primary Science", "subjects/primary/science/"], ["Sec Sciences", "subjects/secondary/sciences/"]] },
      { id: "chinese-tuition", h: "Chinese, Malay & Tamil", cta: "Mother Tongue", txt: `Mother Tongue tutors in ${a.name} teach Chinese, Higher Chinese, Malay and Tamil, from PSLE composition and oral to the secondary exams.`,
        rates: [["Primary", rP], ["Secondary", rS]], links: [["Primary Chinese", "primary-chinese-tuition/"], ["Primary Mother Tongue", "subjects/primary/mother-tongue/"], ["Secondary Mother Tongue", "subjects/secondary/mother-tongue/"]] },
      { id: "humanities-tuition", h: "Humanities", cta: "Humanities", txt: `Humanities tutors in ${a.name} teach Social Studies, Geography and History for lower secondary and for SEC combined Humanities (Social Studies plus an elective).`,
        rates: [["Secondary", rS]], links: [["Humanities guide", "secondary-humanities-tuition/"], ["Secondary Humanities", "subjects/secondary/humanities/"]] },
    ];
    const subjSec = SUBJECTS.map(x => `<div class="loc-lv" id="${x.id}"><h3>${esc(x.h)} tuition in ${esc(a.name)}</h3>
          <p style="font-size:.93rem;line-height:1.55;margin:0 0 8px">${esc(x.txt)}</p>
          <p class="rt">${x.rates.filter(r => r[1]).map(([l, r]) => `${l} ${rng(r)}/h`).join(" · ")}</p>
          <ul>${x.links.map(([n, p]) => `<li><a href="${up(d)}${p}">${n}</a></li>`).join("")}</ul>
          <p style="margin:10px 0 0"><a class="side-more" href="${waLink(`Hi Tutor Trust SG, I'm looking for ${/^[AEIOU]/.test(x.cta) ? "an" : "a"} ${x.cta} tutor in ${a.name}.\nMy child's level: \nMy estate / street: `)}" target="_blank" rel="noopener" data-cta="location-${x.id}">Find ${/^[AEIOU]/.test(x.cta) ? "an" : "a"} ${esc(x.cta)} tutor in ${esc(a.name)} →</a></p></div>`).join("");

    const faqs = [
      [`How many home tutors are there in ${a.name}?`, `We estimate about ${num(a.tutors)} tutors in our database live in or near ${a.name}, ${tutorRank.indexOf(a) ? `the ${ord(tutorRank.indexOf(a) + 1)}-highest` : "the highest"} of ${AREAS.length} towns. Tutors from ${list(a.near.slice(0, 3).map(n => n.name))} also travel to ${a.name}, so most families are matched within 24 hours.`],
      [`Which parts of ${a.name} do your tutors cover?`, `All of ${a.name}, including ${list(subz)}.${stationTxt ? ` Many of our tutors live near ${stationTxt}${lrt.length ? ` or the ${a.name} LRT line` : ""}.` : ""}`],
      nP + nS ? [`Do your tutors know the schools in ${a.name}?`, `Yes. ${a.name} has ${nP ? `${nP} primary school${nP > 1 ? "s" : ""}` : ""}${nP && nS ? " and " : ""}${nS ? `${nS} secondary school${nS > 1 ? "s" : ""}` : ""}${nJ ? `, plus ${list(S.jc)}` : ""}. Our tutors plan lessons around your child's own school worksheets, test formats and past papers, whether that is ${list(schoolsLine.slice(0, 3))} or another school.${ipLine}`]
        : [`Do your tutors know my child's school?`, `Yes. Families in ${a.name} usually attend schools in ${list(a.near.slice(0, 3).map(n => n.name))}. Our tutors plan lessons around your child's own school worksheets, test formats and past papers.`],
      [`Do you have maths tutors in ${a.name}?`, `Yes. Maths is our most requested subject in ${a.name}: Primary Maths for the PSLE, Secondary E-Maths and A-Maths, and JC H2 Maths. Rates are ${rng(rP)} an hour for Primary, ${rng(rS)} for Secondary and ${rng(rJ)} for JC, with $0 agency fee for parents.`],
      [`How much does home tuition cost in ${a.name}?`, `The same as anywhere in Singapore: about ${LEVELS.filter(L => L.rate).slice(0, 3).map(L => `${$(L.rate[0])}–${$(L.rate[1])} an hour for ${L.short}`).join(", ")}, depending on whether you choose a part-time tutor, full-time tutor or current or ex-MOE teacher. There are no agency fees for parents. See our <a href="${up(d)}tuition-rates/">tuition rates</a> or try the <a href="${up(d)}tuition-budget-calculator/">budget calculator</a>.`],
      [`How do I request a tutor in ${a.name}?`, `WhatsApp us at +65 9388 8700 with your estate in ${a.name}, your child's level, the subject and your preferred days. We will send profiles of vetted, background-checked tutors, usually within 24 hours. You pay only the tutor's hourly rate, and only after the 2nd lesson. Parents pay $0 agency fees and no deposit.`],
    ];

    const main = `${CSS}
  <section class="page-hero loc-hero"><div class="wrap">
    ${crumbs(d, [["Tutors", "tutors/"], ["Tutors by location", "tutors/locations/"], [a.name]])}
    <span class="eyebrow">${REGION[a.region]} Singapore · Home tuition</span>
    <h1>Home tuition in ${esc(a.name)}: Maths, English &amp; Science tutors</h1>
    <p class="lead">${esc(lead)}</p>
    ${ESTATE_GUIDE[a.key] ? `<p><a href="${up(d)}${ESTATE_GUIDE[a.key][0]}">${esc(ESTATE_GUIDE[a.key][1])}</a> covers the neighbourhoods, the schools families name, and what to send us.</p>` : ""}
    ${PAIR_GUIDE[a.key] && (!ESTATE_GUIDE[a.key] || PAIR_GUIDE[a.key][0] !== ESTATE_GUIDE[a.key][0]) ? `<p><a href="${up(d)}${PAIR_GUIDE[a.key][0]}">${esc(PAIR_GUIDE[a.key][1])}</a> covers both towns in this pair, with schools and what to send us.</p>` : ""}
    <ul class="loc-stats"><li><b>~${num(a.tutors)}</b> tutors in or near ${esc(a.name)}</li>${nP + nS ? `<li><b>${nP + nS + nJ}</b> schools in ${esc(a.name)}</li>` : ""}<li><b>$0</b> agency fee</li>${a.mrt.length ? `<li><b>${a.mrt.length}</b> MRT/LRT stations</li>` : ""}</ul>
    <div class="btn-row" style="margin-top:20px"><a class="btn btn-wa" href="${waArea(a)}" target="_blank" rel="noopener" data-cta="location-hero">${WA_ICON}<span>Find a tutor in ${esc(a.name)}</span></a></div>
  </div></section>

  <section class="section"><div class="wrap loc-grid">
    <div>
      <h2>Home tutors across ${esc(a.name)}</h2>
      <p>Your tutor comes to your home anywhere in ${esc(a.name)}, or teaches online if you prefer. Tell us your estate or nearest MRT station and we match a tutor who lives nearby, so lessons start on time and fit around school and CCA. ${kRank <= 8 ? `${esc(a.name)} is one of our busiest towns, so we suggest asking early, especially before the new school term.` : `Most ${esc(a.name)} families receive tutor profiles within 24 hours.`}</p>
      <h3>Estates we cover</h3>
      <ul class="loc-chips">${subz.map(z => `<li id="${slug(z)}">${esc(z)}</li>`).join("")}</ul>
      ${a.mrt.length ? `<h3>MRT and LRT stations</h3><ul class="loc-chips mrt">${a.mrt.map(m => `<li>${esc(m.replace(/ (MRT|LRT)$/, ""))} <i>${m.slice(-3)}</i></li>`).join("")}</ul>` : ""}
      <p class="muted" style="font-size:.9rem">Nearby towns: ${a.near.map(n => `<a href="../${n.slug}/">${esc(n.name)}</a>`).join(" · ")}</p>
    </div>
    <div class="loc-how"><h3>How it works</h3><ol>
      <li><b>Tell us what you need.</b> Your estate in ${esc(a.name)}, your child's level, the subject and preferred days.</li>
      <li><b>Get tutor profiles in 24 hours.</b> We shortlist vetted tutors who live near ${esc(a.name)} and know the local schools.</li>
      <li><b>Choose and start.</b> You pick the tutor. Parents pay $0 agency fee, and only pay the tutor after the 2nd lesson.</li></ol>
      <p style="margin:14px 0 0"><a class="btn btn-gold" href="${waArea(a)}" target="_blank" rel="noopener" data-cta="location-how">WhatsApp us</a> <a class="side-more" href="${up(d)}get-a-tutor/">Get a tutor in 24h →</a></p></div>
  </div></section>

  ${nP + nS + nJ ? `<section class="section white"><div class="wrap">
    <div class="section-head"><span class="eyebrow">Local schools</span><h2>Schools in ${esc(a.name)} our tutors prepare students for</h2>
      <p class="lead">Tutors follow your child's own school: its worksheets, test formats, weighted assessments and past papers.${ipLine}</p></div>
    <div class="loc-sch">${schoolCol("Primary schools", S.primary)}${schoolCol("Secondary schools", S.secondary)}${schoolCol("Junior colleges", S.jc)}</div>
    <p class="loc-note">School list: Ministry of Education, General Information of Schools (data.gov.sg).</p>
  </div></section>` : ""}

  <section class="section white" id="subjects"><div class="wrap">
    <div class="section-head"><span class="eyebrow">By subject</span><h2>Maths, English and Science tuition in ${esc(a.name)}</h2>
      <p class="lead">The subjects ${esc(a.name)} parents ask us for most, with what our tutors cover and current hourly rates.</p></div>
    <div class="loc-levels">${subjSec}</div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="section-head"><span class="eyebrow">Subjects</span><h2>Tuition by level in ${esc(a.name)}</h2>
      <p class="lead">Choose a level to see how our tutors teach each subject. Rates are the same island-wide, with $0 agency fees.</p></div>
    <div class="loc-levels">${levels}</div>
    <p style="margin-top:16px"><a class="side-more" href="${up(d)}tuition-rates/">See full tuition rates →</a> &nbsp; <a class="side-more" href="${up(d)}resources/">Free notes for students →</a></p>
  </div></section>

  <section class="section white" id="faq"><div class="wrap narrow">
    <div class="section-head"><span class="eyebrow">FAQ</span><h2>Home tuition in ${esc(a.name)}: FAQs</h2></div>
    ${faqHTML(faqs)}
  </div></section>

  <section class="section"><div class="wrap">
    ${callout(d, `Looking for a tutor in ${esc(a.name)}?`, `Tell us your estate, your child's level and subject. We'll send profiles of tutors near ${esc(a.name)}, usually within 24 hours.`, waArea(a), "WhatsApp us")}
    <h2 style="margin-top:44px;font-size:1.3rem">Home tutors in nearby towns</h2>
    <ul class="loc-near">${a.near.map(n => `<li><a href="../${n.slug}/">${esc(n.name)} <small>~${num(n.tutors)} tutors</small></a></li>`).join("")}<li><a href="../">All towns <small>map</small></a></li></ul>
  </div></section>
`;
    const subTitle = a.subzones.find(z => !z.startsWith(a.name) && z.length < 14);
    let title = `Home Tuition in ${a.name}: Maths, English & Science Tutors | Tutor Trust SG`;
    if (title.length - 17 > 65) title = `Home Tutors in ${a.name}: Maths, English & Science | Tutor Trust SG`;
    const desc = `About ${num(a.tutors)} home tutors near ${a.name}${(z => z.length ? ` (${z.slice(0, 2).join(", ")})` : "")(a.subzones.filter(z => !z.startsWith(a.name)))}. 1-to-1 tuition for PSLE, O-Level and A-Level${nP + nS ? `, tutors who know ${a.name}'s ${nP + nS + nJ} schools` : ""}. $0 agency fee.`;
    writeOut(`tutors/locations/${a.slug}/index.html`, page({ depth: d, nav: "locations", url, title, desc,
      lds: [crumbLD([["Tutors", "/tutors/"], ["Tutors by location", "/tutors/locations/"], [a.name, url]]), faqLD(faqs),
        { "@context": "https://schema.org", "@type": "Service", name: `Home tuition in ${a.name}`, serviceType: "Home tuition", url: BASE + url, provider: { "@id": BASE + "/#organization" },
          areaServed: { "@type": "Place", name: `${a.name}, Singapore`, containedInPlace: { "@type": "Country", name: "Singapore" } },
          offers: { "@type": "AggregateOffer", priceCurrency: "SGD", lowPrice: allRate[0], highPrice: allRate[1] } }],
      main, cms: "collections/settings/entries/locations" }), srcFiles);
  }
  }
  return { build, areas: AREAS.map(a => ({ name: a.name, slug: a.slug, tutors: a.tutors, region: REGION[a.region], kids: a.kids, pop: a.pop, schools: a.schools })), teaser };
};
