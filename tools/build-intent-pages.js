/*
 * Subject-level and neighbourhood guides:
 *   /psle-english-tuition/ and the other subject guides
 *   /home-tuition-tampines/ and the other estate guides
 * Rates are read from the live tuition-rates table (RATE_ROWS). Town facts are
 * read from the location builder so tutor counts and school names stay aligned.
 */
"use strict";
const path = require("path");

module.exports = function buildIntent(h) {
  const { ROOT, BASE, esc, up, page, writeOut, crumbs, crumbLD, waLink, WA_ICON, ORG, ld, strip, RATE_ROWS } = h;
  const DATA = require(path.join(ROOT, "content/intent-pages.js"));
  const areas = h.areas || [];
  const byName = Object.fromEntries(areas.map(a => [a.name, a]));
  const num = n => Number(n).toLocaleString("en-SG");
  const $ = n => "$" + n;
  const TYPES = ["part-time tutor", "full-time tutor", "current or ex-MOE teacher"];

  const rowsFor = keys => {
    const rows = RATE_ROWS.filter(r => keys.some(k => k.test(r.name)));
    if (rows.length !== keys.length) throw new Error("intent pages: rate row missing for " + keys.map(k => k).join(", "));
    return rows;
  };
  const span = (rows, i) => {
    const v = rows.map(r => r.r[i]).filter(Boolean);
    if (!v.length) return null;
    return [Math.min(...v.map(x => x[0])), Math.max(...v.map(x => x[1]))];
  };
  const month = (rate, hours) => Math.round(rate * hours * 4 / 10) * 10;

  function rateBlock(label, keys, hours) {
    const rows = rowsFor(keys);
    const cols = [0, 1, 2].map(i => span(rows, i)).filter(Boolean);
    const lo = Math.min(...cols.map(c => c[0]));
    const hi = Math.max(...cols.map(c => c[1]));
    const parts = [0, 1, 2].map(i => {
      const v = span(rows, i);
      return v ? `${$(v[0])}–${$(v[1])} with a ${TYPES[i]}` : "";
    }).filter(Boolean);
    const sentence = `${label} home tuition in Singapore costs about ${$(lo)}–${$(hi)} an hour in 2026/2027: ${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}. With one ${hours}-hour lesson a week, budget about ${$(month(lo, hours))}–${$(month(hi, hours))} a month. Parents pay $0 agency fees and no deposit, and only the tutor's hourly rate after the 2nd lesson.`;
    const table = `<div class="table-wrap"><table class="ra-table"><caption>${esc(label)} home tuition rates per hour (SGD), 2026/2027, from the Tutor Trust SG rates table.</caption>
      <thead><tr><th scope="col">Level</th><th scope="col">Part-time tutor</th><th scope="col">Full-time tutor</th><th scope="col">Current / ex-MOE teacher</th></tr></thead>
      <tbody>${rows.map(r => `<tr><th scope="row">${esc(r.name)}</th>${[0, 1, 2].map(i => `<td>${r.r[i] ? `${$(r.r[i][0])}–${$(r.r[i][1])}` : "–"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
      <p class="ra-more"><a href="${up(1)}tuition-rates/">Full 2026/2027 rates</a> · <a href="${up(1)}tuition-rates/2027-report/">2027 rates report</a> · <a href="${up(1)}tuition-budget-calculator/">Budget calculator</a></p>`;
    return { sentence, table, lo, hi };
  }

  const CSS = `<style>
.intent-answer{background:var(--blue-soft);border-radius:14px;padding:14px 16px;margin:0 0 18px;line-height:1.6}
.intent-answer b{color:var(--blue-deep)}
.intent-sec h2{font-size:1.35rem;margin:28px 0 8px}
.intent-sec p,.intent-sec li{line-height:1.65}
.intent-sec table.fmt{width:100%}
.intent-sec table.fmt th,.intent-sec table.fmt td{white-space:normal;vertical-align:top}
.intent-sec table.fmt th{width:34%}
.intent-sec ul{margin:8px 0 0;padding-left:1.2rem}
.intent-links{display:flex;flex-wrap:wrap;gap:8px;list-style:none;padding:0;margin:12px 0 0}
.intent-links a{display:inline-block;text-decoration:none;border:1px solid var(--blue-line);border-radius:999px;padding:6px 12px;font-size:.9rem;font-weight:600;color:var(--blue);background:#fff}
.intent-links a:hover{background:var(--blue-soft)}
.intent-steps{margin:8px 0 0;padding-left:1.2rem}
.intent-steps li{margin:0 0 8px}
.hub-links{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;list-style:none;padding:0;margin:0}
.hub-links a{display:block;text-decoration:none;background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px 14px;font-weight:700;color:inherit}
.hub-links a small{display:block;font-weight:600;color:var(--muted);margin-top:2px}
.hub-links a:hover{border-color:var(--blue-line)}
</style>`;

  const firstSentence = s => { const i = s.indexOf(". "); return i >= 40 ? s.slice(0, i + 1) : s; };
  function fill(s, bag) {
    return String(s).replace(/\{\{(\w+)\}\}/g, (_, k) => (bag[k] == null ? "" : String(bag[k])));
  }
  function prose(blocks) {
    return blocks.map(b => `<h2>${esc(b.h)}</h2>${(b.p || []).map(t => `<p>${esc(t)}</p>`).join("")}${b.ul ? `<ul>${b.ul.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}`).join("\n");
  }
  function faqHtml(faqs) {
    return `<div class="faq-list">${faqs.map(([q, a]) => `<details class="faq-d"><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("")}</div>`;
  }
  function faqLd(faqs) {
    return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: strip(a) } })) };
  }
  function linkList(links) {
    return `<ul class="intent-links">${links.map(([n, href]) => `<li><a href="${up(1)}${href}">${esc(n)}</a></li>`).join("")}</ul>`;
  }
  function withShared(links, extra) {
    const seen = new Set(links.map(([, href]) => href));
    return links.concat(extra.filter(([, href]) => !seen.has(href)));
  }
  const chipOf = p => p.chip || p.h1;
  const highlightedSubjects = DATA.subjects.filter(s => s.highlight).map(s => [chipOf(s), `${s.slug}/`]);
  const highlightedEstates = DATA.estates.filter(e => e.highlight).map(e => [e.chip || e.h1, `${e.slug}/`]);
  function extraLinks(kind, slug) {
    const list = [
      ["All tuition guides", "tuition/"],
      ["2027 Term 1 parent checklist", "guides/psle-sec-2027-term-1-checklist/"],
      ...(kind === "subject" ? highlightedEstates : highlightedSubjects),
    ];
    return list.filter(([, href]) => href !== `${slug}/`);
  }
  function steps() {
    return `<h2>How matching works</h2>
      <ol class="intent-steps">
        <li><b>Tell us the details.</b> WhatsApp +65 9388 8700 or use the request form. Send the level, subject, school, nearest MRT or estate, and whether you want lessons at home or live online.</li>
        <li><b>Get a shortlist.</b> We send profiles of vetted, background-checked tutors, usually within 24 hours. You can ask for a part-time or undergraduate tutor, a full-time tutor, or a current or ex-MOE teacher.</li>
        <li><b>Choose and start.</b> Parents pay $0 agency fees and no deposit. You pay only the tutor's hourly rate, and only after the 2nd lesson.</li>
      </ol>`;
  }
  function placeLabel(p) {
    if (p.place) return p.place;
    if (!p.areas || p.areas.length < 2) return p.areas[0];
    return p.areas.slice(0, -1).join(", ") + " and " + p.areas[p.areas.length - 1];
  }
  function areaServed(areas) {
    const places = areas.map(n => ({ "@type": "Place", name: `${n}, Singapore`, containedInPlace: { "@type": "Country", name: "Singapore" } }));
    return places.length === 1 ? places[0] : places;
  }
  const orgLd = {
    "@context": "https://schema.org", "@type": "EducationalOrganization", "@id": BASE + "/#organization",
    name: "Tutor Trust SG", url: BASE + "/", telephone: "+65 9388 8700",
    identifier: { "@type": "PropertyValue", name: "UEN", value: "53472477M" },
    areaServed: { "@type": "Country", name: "Singapore" },
    sameAs: ["https://www.facebook.com/sgtutortrust/", "https://www.instagram.com/tutortrustsg", "https://www.linkedin.com/company/103348508/"],
  };
  function callout(d, waText) {
    return `<div class="callout"><div><h3>Get a tutor shortlist</h3><p>Tell us the level, subject and estate. We usually send profiles of vetted, background-checked tutors within 24 hours. Parents pay $0 agency fees and no deposit, and only the tutor's hourly rate after the 2nd lesson. WhatsApp +65 9388 8700.</p></div>
      <div class="btn-row"><a class="btn btn-wa" href="${waLink(waText)}" target="_blank" rel="noopener" data-cta="intent-wa">${WA_ICON}<span>WhatsApp +65 9388 8700</span></a><a class="btn btn-outline" href="${up(d)}get-a-tutor/" data-cta="intent-get">Request a tutor</a></div></div>`;
  }
  const feeFaq = ["Does Tutor Trust SG charge parents an agency fee or a deposit?", "No. Parents pay $0 agency fees and no deposit. You pay only the tutor's hourly rate, and only after the 2nd lesson. Tutors are vetted and background-checked, and a shortlist is usually sent within 24 hours. WhatsApp +65 9388 8700 or request profiles at tutortrust.sg/get-a-tutor/. Tutor Trust SG is registered in Singapore, UEN 53472477M."];
  const forbid = /\bfree replacement\b|\breplacement at no\b|\bat no extra cost\b|\bguarantee[ds]?\b|\b2-grade\b|\bgrade improvement\b|\bwill improve your\b|\bace the\b|\btop grades\b/i;

  const built = [];

  for (const p of DATA.subjects) {
    const d = 1, url = `/${p.slug}/`;
    const rate = rateBlock(p.rateLabel, p.rateKeys, p.hours);
    if (p.title.length > 65) throw new Error("title too long: " + p.slug + " (" + p.title.length + ")");
    if (p.desc.length > 158) throw new Error("desc too long: " + p.slug + " (" + p.desc.length + ")");
    const faqs = [...p.faqs, feeFaq];
    const wa = `Hi Tutor Trust SG, I would like a tutor.\nPage: ${p.h1}\nLevel and subject: \nHome or online: `;
    const main = `${CSS}
    <section class="page-hero"><div class="wrap">
      ${crumbs(d, p.crumbs)}
      <span class="eyebrow">${esc(p.eyebrow)}</span>
      <h1>${esc(p.h1)}</h1>
      <p class="lead">${esc(firstSentence(p.answer))}</p>
    </div></section>
    <section class="section"><div class="wrap narrow intent-sec">
      <p class="intent-answer"><b>In short:</b> ${esc(p.answer)}</p>
      <h2>How much does ${esc(p.rateLabel)} tuition cost?</h2>
      <p>${esc(rate.sentence)}</p>
      ${rate.table}
      <h2>What the assessment involves</h2>
      <div class="table-wrap"><table class="ra-table fmt"><caption>${esc(p.tableCaption)}</caption><tbody>
        ${p.table.map(([a, b]) => `<tr><th scope="row">${esc(a)}</th><td>${esc(b)}</td></tr>`).join("")}
      </tbody></table></div>
      ${prose(p.sections)}
      ${steps()}
      <h2>Related pages</h2>
      <p>These guides sit next to the subject learning plans and the free notes. The learning plan describes how tutors structure lessons. This page answers the exam format, the scoring, and the cost. Estate guides cover home tuition in the towns parents search for.</p>
      ${linkList(withShared([...p.links, ["Tutors by town", "tutors/locations/"], ["Get a tutor", "get-a-tutor/"]], extraLinks("subject", p.slug)))}
      <div style="margin-top:28px">${callout(d, wa)}</div>
    </div></section>
    <section class="section white" id="faq"><div class="wrap narrow">
      <div class="section-head"><span class="eyebrow">FAQ</span><h2>${esc(p.h1)}: questions parents ask</h2></div>
      ${faqHtml(faqs)}
    </div></section>`;
    if (forbid.test(strip(main))) throw new Error("intent page failed brand check: " + p.slug);
    writeOut(`${p.slug}/index.html`, page({
      depth: d, nav: p.nav, url, title: p.title, desc: p.desc,
      lds: [
        orgLd,
        crumbLD(p.crumbs.map((c, i) => i === p.crumbs.length - 1 ? [c[0], url] : [c[0], c[1].startsWith("/") ? c[1] : "/" + c[1]])),
        faqLd(faqs),
        { "@context": "https://schema.org", "@type": "Service", name: p.h1, serviceType: "Home tuition", url: BASE + url,
          description: p.desc, provider: { "@id": BASE + "/#organization" }, areaServed: { "@type": "Country", name: "Singapore" },
          offers: { "@type": "AggregateOffer", priceCurrency: "SGD", lowPrice: rate.lo, highPrice: rate.hi } },
      ],
      main, cms: "collections/pages/entries/intent-" + p.slug,
    }), ["build.js", "tools/build-intent-pages.js", "content/intent-pages.js", "tuition-rates/index.html"], "2026-12-12");
    built.push({ url, title: p.h1, desc: p.desc, kind: "subject" });
  }

  function bagFor(names) {
    const list = names.map(n => byName[n]).filter(Boolean);
    if (list.length !== names.length) throw new Error("intent estate missing area: " + names.join(", "));
    const tutors = list.reduce((s, a) => s + a.tutors, 0);
    const kids = list.reduce((s, a) => s + (a.kids || 0), 0);
    const pop = list.reduce((s, a) => s + (a.pop || 0), 0);
    return {
      list, tutors: num(tutors), kids: num(kids), pop: num(pop),
      rawTutors: tutors,
    };
  }

  const levelKeys = [[/Primary/], [/Lower Secondary|Upper Secondary/], [/Junior College/]];
  function estateRates() {
    const keys = [/Lower Primary|Upper Primary/, /Lower Secondary/, /Upper Secondary/, /Junior College/];
    const rows = RATE_ROWS.filter(r => keys.some(k => k.test(r.name)) && /Primary|Secondary|Junior College/.test(r.name) && !/IB|IGCSE|Preschool/.test(r.name));
    const want = ["Lower Primary", "Upper Primary", "Lower Secondary", "Upper Secondary", "Junior College"];
    const picked = want.map(w => rows.find(r => r.name.startsWith(w))).filter(Boolean);
    if (picked.length < 5) throw new Error("intent estate rates incomplete");
    const cols = [0, 1, 2].map(i => span(picked, i)).filter(Boolean);
    const lo = Math.min(...cols.map(c => c[0]));
    const hi = Math.max(...cols.map(c => c[1]));
    const table = `<div class="table-wrap"><table class="ra-table"><caption>Home tuition rates per hour in Singapore (SGD), 2026/2027. The same table applies in every town.</caption>
      <thead><tr><th scope="col">Level</th><th scope="col">Part-time tutor</th><th scope="col">Full-time tutor</th><th scope="col">Current / ex-MOE teacher</th></tr></thead>
      <tbody>${picked.map(r => `<tr><th scope="row">${esc(r.name)}</th>${[0, 1, 2].map(i => `<td>${r.r[i] ? `${$(r.r[i][0])}–${$(r.r[i][1])}` : "–"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
      <p class="ra-more">Primary lessons are often 1.5 hours, secondary 1.5 hours and JC 2 hours, once a week. <a href="${up(1)}tuition-rates/">Full rates</a> · <a href="${up(1)}tuition-budget-calculator/">Budget calculator</a></p>`;
    return { table, lo, hi };
  }

  for (const p of DATA.estates) {
    if (p.title.length > 65) throw new Error("title too long: " + p.slug + " (" + p.title.length + ")");
    if (p.desc.length > 158) throw new Error("desc too long: " + p.slug + " (" + p.desc.length + ")");
    const d = 1, url = `/${p.slug}/`;
    const bag = bagFor(p.areas);
    const rate = estateRates();
    const answer = fill(p.answer, bag);
    const sections = p.sections.map(s => ({
      h: fill(s.h, bag),
      p: (s.p || []).map(t => fill(t, bag)),
      ul: s.ul ? s.ul.map(t => fill(t, bag)) : undefined,
    }));
    const areaLinks = (p.areaPages && p.areaPages.length) ? p.areaPages : p.areas.map(n => {
      const a = byName[n];
      return [`${n} tutors, schools and map`, `tutors/locations/${a.slug}/`];
    });
    const nearLinks = (p.nearby || []).map(n => {
      const a = byName[n];
      return a ? [`Tutors in ${n}`, `tutors/locations/${a.slug}/`] : null;
    }).filter(Boolean);
    const guideLinks = (p.guideLinks || []).map(([n, href]) => [`${n} home tuition guide`, href]);
    const subjectLinks = withShared(highlightedSubjects, [
      ["Primary Chinese tuition", "primary-chinese-tuition/"],
      ["Lower Secondary Science", "sec-1-2-science-tuition/"],
      ["Secondary Humanities", "secondary-humanities-tuition/"],
      ["JC General Paper", "jc-gp-tuition/"],
    ]);
    const faqs = p.faqs.map(([q, a]) => [fill(q, bag), fill(a, bag)]).concat([feeFaq]);
    const wa = `Hi Tutor Trust SG, I am looking for a home tutor.\nArea: ${p.areas.join(" / ")}\nNearest MRT or street: \nLevel and subject: `;
    const facts = bag.list.map(a => {
      const nSch = a.schools ? a.schools.primary.length + a.schools.secondary.length + (a.schools.jc || []).length : 0;
      return `${esc(a.name)}: about ${num(a.tutors)} tutors in or near the town, ${num(a.kids)} residents aged 5 to 19, and ${nSch} primary, secondary and JC schools on the MOE list`;
    }).join(". ");
    const main = `${CSS}
    <section class="page-hero"><div class="wrap">
      ${crumbs(d, p.crumbs)}
      <span class="eyebrow">${esc(p.eyebrow)}</span>
      <h1>${esc(p.h1)}</h1>
      <p class="lead">${esc(firstSentence(answer))}</p>
    </div></section>
    <section class="section"><div class="wrap narrow intent-sec">
      <p class="intent-answer"><b>In short:</b> ${esc(answer)}</p>
      <h2>Rates in ${esc(placeLabel(p))}</h2>
      <p>Home tuition uses one hourly table for every Singapore town, including ${esc(placeLabel(p))}. Parents pay $0 agency fees and no deposit, and only the tutor's hourly rate after the 2nd lesson.</p>
      ${rate.table}
      ${prose(sections)}
      ${steps()}
      <h2>Town pages, nearby towns, and subjects</h2>
      <p>${facts}. Population and school-age counts follow the General Household Survey 2025 figures used on our town pages. School lists follow the Ministry of Education list on those pages. Tutor counts are estimates of tutors in our database who live in or near the town.</p>
      ${linkList(withShared([...areaLinks, ...nearLinks, ...guideLinks, ...subjectLinks, ["All towns", "tutors/locations/"], ["Get a tutor", "get-a-tutor/"]], extraLinks("estate", p.slug)))}
      <div style="margin-top:28px">${callout(d, wa)}</div>
    </div></section>
    <section class="section white" id="faq"><div class="wrap narrow">
      <div class="section-head"><span class="eyebrow">FAQ</span><h2>${esc(p.h1)}: questions parents ask</h2></div>
      ${faqHtml(faqs)}
    </div></section>`;
    if (forbid.test(strip(main))) throw new Error("intent page failed brand check: " + p.slug);
    writeOut(`${p.slug}/index.html`, page({
      depth: d, nav: p.nav, url, title: p.title, desc: p.desc,
      lds: [
        orgLd,
        crumbLD(p.crumbs.map((c, i) => i === p.crumbs.length - 1 ? [c[0], url] : [c[0], c[1].startsWith("/") ? c[1] : "/" + c[1]])),
        faqLd(faqs),
        { "@context": "https://schema.org", "@type": "Service", name: p.h1, serviceType: "Home tuition", url: BASE + url,
          description: p.desc, provider: { "@id": BASE + "/#organization" },
          areaServed: areaServed(p.areas),
          offers: { "@type": "AggregateOffer", priceCurrency: "SGD", lowPrice: rate.lo, highPrice: rate.hi } },
      ],
      main, cms: "collections/pages/entries/intent-" + p.slug,
    }), ["build.js", "tools/build-intent-pages.js", "content/intent-pages.js", "tuition-rates/index.html", "content/settings/locations.json"], "2026-12-12");
    built.push({ url, title: p.h1, desc: p.desc, kind: "estate", areas: p.areas, slug: p.slug });
  }

  const guideByArea = {};
  for (const b of built) if (b.kind === "estate") for (const name of b.areas) {
    if (!guideByArea[name]) guideByArea[name] = { url: b.url, title: b.title, slug: b.slug };
  }

  function hub(rel, depth) {
    const u = up(depth);
    const subjects = DATA.subjects.map(p => `<li><a href="${u}${p.slug}/">${esc(p.h1)}<small>${esc(p.eyebrow)}</small></a></li>`).join("");
    const estates = DATA.estates.map(p => `<li><a href="${u}${p.slug}/">${esc(p.h1)}<small>${esc(p.eyebrow)}</small></a></li>`).join("");
    return `<style>.hub-links{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;list-style:none;padding:0;margin:0}.hub-links a{display:block;text-decoration:none;background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px 14px;font-weight:700;color:inherit}.hub-links a small{display:block;font-weight:600;color:var(--muted);margin-top:2px}.hub-links a:hover{border-color:var(--blue)}</style>
    <section class="section" id="intent-guides"><div class="wrap">
      <div class="section-head"><span class="eyebrow">Guides</span><h2>Subject and neighbourhood guides</h2>
        <p class="lead">Direct answers on the subjects and estates parents search for, with the 2026/2027 hourly rates and a link to the matching learning plan or town map.</p></div>
      <h3 style="margin:0 0 10px">By subject and level</h3>
      <ul class="hub-links">${subjects}</ul>
      <h3 style="margin:22px 0 10px">By neighbourhood</h3>
      <ul class="hub-links">${estates}</ul>
    </div></section>`;
  }
  const HUBS = new Set(["index.html", "subjects/index.html", "subjects/primary/index.html", "subjects/secondary/index.html", "subjects/jc/index.html"]);
  function inject(rel, html, depth) {
    if (!HUBS.has(rel) || html.includes('id="intent-guides"')) return html;
    const block = hub(rel, depth);
    if (html.includes("</main>")) return html.replace("</main>", block + "\n</main>");
    return html;
  }

  /* /tuition/ — index so every subject and estate guide is linked from one URL */
  {
    const d = 1, url = "/tuition/";
    const title = "Singapore Tuition Guides | Tutor Trust SG";
    const desc = "PSLE, secondary and JC tuition guides, plus home tuition in Bishan, Tampines, Punggol, Woodlands and Jurong. $0 agency fee, no deposit.";
    if (title.length > 65) throw new Error("tuition hub title too long");
    if (desc.length > 158) throw new Error("tuition hub desc too long");
    const rate = estateRates();
    const card = p => `<li><a href="${up(d)}${p.slug}/">${esc(p.chip || p.h1)}<small>${esc(p.eyebrow)}</small></a></li>`;
    const group = (heading, items) => `<h2>${esc(heading)}</h2><ul class="hub-links">${items.map(card).join("")}</ul>`;
    const faqs = [
      ["Which tuition guide should I open?", "Open the subject if you already know the exam: PSLE Math, English or Science, secondary E-Math and A-Math, pure or combined Science, or JC H2 Math and Chemistry. Open an estate guide if you are searching by town, such as Bishan and Toa Payoh, Tampines and Pasir Ris, or Punggol and Sengkang. Each page links to the others."],
      ["Do these pages use a different price from the rates table?", "No. Every guide copies its hourly figures from Tutor Trust SG's 2026/2027 tuition rates table. The same part-time, full-time, and current or ex-MOE teacher bands apply in every town. Parents pay $0 agency fees and no deposit."],
      ["Is home tuition available in these estates and online?", "Yes. Lessons are 1-to-1 at your home, islandwide, or live online. Tell us the estate or nearest MRT and the subject. Tutors usually travel 20 to 40 minutes for a weekly student. Online uses the same hourly rate."],
      ["How do I ask for a tutor from one of these pages?", "WhatsApp +65 9388 8700 or use the request form at get-a-tutor. Send the level, subject, school and estate. We shortlist vetted, background-checked tutors, usually within 24 hours. You pay only the tutor's hourly rate after the 2nd lesson."],
      ["Where is the 2027 Term 1 parent checklist?", "The free 2027 Term 1 checklist is linked from the PSLE and secondary guides. It covers a December catch-up for a P5 child heading into the PSLE year, and a Sec 3–4 diagnostic before Term 1. It is not a grade promise."],
      feeFaq,
    ];
    const wa = "Hi Tutor Trust SG, I would like a tutor.\nLevel and subject: \nEstate: \nHome or online: ";
    const main = `${CSS}
    <section class="page-hero"><div class="wrap">
      ${crumbs(d, [["Tuition guides"]])}
      <span class="eyebrow">PSLE · Secondary · JC · Estates</span>
      <h1>Singapore tuition guides</h1>
      <p class="lead">Subject guides for the exams parents search for, and home-tuition guides for major residential estates. Each page has the syllabus context, the 2026/2027 hourly rates, and a way to request a tutor.</p>
    </div></section>
    <section class="section"><div class="wrap narrow intent-sec">
      <p class="intent-answer"><b>In short:</b> Tutor Trust SG matches 1-to-1 home and online tutors in Singapore. Parents pay $0 agency fees and no deposit, and only the tutor's hourly rate after the 2nd lesson. A shortlist of vetted, background-checked tutors is usually sent within 24 hours.</p>
      ${group("Subjects and levels", DATA.subjects.filter(p => p.highlight))}
      ${group("More subject guides", DATA.subjects.filter(p => !p.highlight))}
      ${group("Home tuition by estate", DATA.estates.filter(p => p.highlight))}
      ${group("More neighbourhood guides", DATA.estates.filter(p => !p.highlight))}
      <h2>Hourly rates, whatever the estate</h2>
      <p>Home tuition costs the same in Bishan, Tampines, Punggol, Woodlands and Jurong. The table is the 2026/2027 rate card: part-time and undergraduate tutors, full-time tutors, and current or ex-MOE teachers.</p>
      ${rate.table}
      ${steps()}
      <p>For the December holidays and the first week of school, use the <a href="${up(d)}guides/psle-sec-2027-term-1-checklist/">2027 Term 1 parent checklist</a>. It covers a P5 child heading into the PSLE year, and a Sec 3–4 diagnostic.</p>
      <div style="margin-top:28px">${callout(d, wa)}</div>
    </div></section>
    <section class="section white" id="faq"><div class="wrap narrow">
      <div class="section-head"><span class="eyebrow">FAQ</span><h2>Tuition guides: questions parents ask</h2></div>
      ${faqHtml(faqs)}
    </div></section>`;
    if (forbid.test(strip(main))) throw new Error("tuition hub failed brand check");
    const items = [...DATA.subjects, ...DATA.estates];
    writeOut("tuition/index.html", page({
      depth: d, nav: "", url, title, desc,
      lds: [
        orgLd,
        crumbLD([["Tuition guides", url]]),
        faqLd(faqs),
        { "@context": "https://schema.org", "@type": "CollectionPage", name: "Singapore tuition guides", url: BASE + url,
          isPartOf: { "@id": BASE + "/#website" }, about: { "@id": BASE + "/#organization" },
          mainEntity: { "@type": "ItemList", itemListElement: items.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${BASE}/${p.slug}/`, name: p.h1 })) } },
        { "@context": "https://schema.org", "@type": "Service", name: "Home tuition matching in Singapore", serviceType: "Home tuition", url: BASE + url,
          description: desc, provider: { "@id": BASE + "/#organization" }, areaServed: { "@type": "Country", name: "Singapore" },
          offers: { "@type": "AggregateOffer", priceCurrency: "SGD", lowPrice: rate.lo, highPrice: rate.hi } },
      ],
      main, cms: "collections/pages/entries/tuition-guides",
    }), ["build.js", "tools/build-intent-pages.js", "content/intent-pages.js", "content/intent-batch.js", "tuition-rates/index.html"], "2026-12-12");
    built.push({ url, title: "Singapore tuition guides", desc, kind: "hub" });
  }

  const llms = [
    "## Subject and neighbourhood guides",
    `- [Singapore tuition guides](${BASE}/tuition/): index of PSLE, secondary, JC and estate home-tuition pages, with 2026/2027 rates`,
    ...DATA.subjects.map(p => `- [${p.h1}](${BASE}/${p.slug}/): ${p.desc}`),
    ...DATA.estates.map(p => `- [${p.h1}](${BASE}/${p.slug}/): ${p.desc}`),
  ].join("\n");

  return { built, guideByArea, inject, llms, levelKeys };
};
