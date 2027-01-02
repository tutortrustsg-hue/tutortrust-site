/* One page per secondary school (/secondary-schools/<slug>/) and per junior college (/junior-colleges/<slug>/),
   plus a hub page for each. Data: the same MOE figures as the cut-off tables
   (content/settings/cut-off-points.json and jc-cut-off-points.json), so every number matches those pages. */
module.exports = ({ ROOT, BASE, esc, page, writeOut, crumbs, crumbLD, waLink, WA_ICON }) => {
  const fs = require("fs"), path = require("path");
  const D = JSON.parse(fs.readFileSync(path.join(ROOT, "content/settings/cut-off-points.json"), "utf8"));
  const J = JSON.parse(fs.readFileSync(path.join(ROOT, "content/settings/jc-cut-off-points.json"), "utf8"));
  const S = D.schools;
  const YEAR = (D.source.match(/range of (\d{4})/) || [, "2026"])[1];
  const INTAKE = (D.applies.match(/\d{4}/) || [, "2027"])[0];
  const slug = n => n.toLowerCase().replace(/['’.]/g, "").replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const cop = r => r ? r[2] + (r[3] ? `(${r[3]})` : "") : null;
  const rng = r => r ? `${r[0]}${r[1] ? `(${r[1]})` : ""} to ${r[2]}${r[3] ? `(${r[3]})` : ""}` : "–";
  const list = a => a.length > 1 ? a.slice(0, -1).join(", ") + " and " + a[a.length - 1] : a[0] || "";
  const nature = s => ({ "Co-ed": "co-educational", Boys: "boys'", Girls: "girls'" })[s.nature] || s.nature.toLowerCase();
  const zoneTxt = s => s.zone ? `in the ${s.zone.toLowerCase()} of Singapore` : "in Singapore";
  const SRC = `Source: MOE SchoolFinder, PSLE score range of ${YEAR} (the ${YEAR} Secondary 1 posting), published on 18 December ${YEAR}. Checked by Tutor Trust SG on ${new Date(D.checked).toLocaleDateString("en-SG", { day: "numeric", month: "long", year: "numeric" })}.`;
  const CSS = `<style>.sc-t{width:100%;border-collapse:collapse;background:#fff;font-size:.95rem;margin:8px 0 6px}.sc-t th,.sc-t td{padding:9px 10px;border-bottom:1px solid var(--line);text-align:left}.sc-t thead th{background:var(--blue-soft);font-size:.88rem}.sc-t td.c{text-align:center;white-space:nowrap}.sc-src{font-size:.86rem;color:var(--muted)}.sc-l{list-style:none;padding:0;margin:8px 0 16px;display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:8px}.sc-l li a{display:flex;justify-content:space-between;gap:8px;padding:9px 12px;border:1px solid var(--line);border-radius:10px;background:#fbfcfe;text-decoration:none}.sc-l li span{color:var(--muted);white-space:nowrap;font-size:.88rem}.sc-z{margin-top:26px}</style>`;
  const faqBlock = faqs => `<div class="faq-list">${faqs.map(([q, a]) => `<details class="faq-d"><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("")}</div>`;
  const faqLD = faqs => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
  const cta = (txt, tag) => `<div class="card card-pad" style="margin-top:24px"><h2 style="font-size:1.15rem;margin:0 0 8px">Get ready before Term 1</h2>
    <p style="margin:0 0 14px">Tutor profiles within 24 hours, $0 agency fees, no deposit, and you pay only after the 2nd lesson.</p>
    <a class="btn btn-wa" href="${waLink(txt)}" target="_blank" rel="noopener" data-cta="${tag}">${WA_ICON} WhatsApp us</a> <a class="btn btn-outline" href="../../get-a-tutor/" data-cta="${tag}-form">Get tutor profiles</a></div>`;

  /* ---------------- secondary schools ---------------- */
  const withPG3 = S.filter(s => s.pg3).sort((a, b) => a.pg3[2] - b.pg3[2] || a.name.localeCompare(b.name));
  const used = new Set();
  const SL = new Map(S.map(s => { let k = slug(s.name); while (used.has(k)) k += "-2"; used.add(k); return [s.name, k]; }));
  const best = s => s.pg3 ? s.pg3[2] : s.ip ? s.ip[2] : 99;
  const label = s => s.pg3 ? `G3 cut-off ${cop(s.pg3)}` : s.ip ? `IP cut-off ${cop(s.ip)}` : "";

  for (const s of S) {
    const k = SL.get(s.name), url = `/secondary-schools/${k}/`;
    const rows = [["Integrated Programme (IP)", s.ip, s.affIP], ["Posting Group 3 (G3)", s.pg3, s.aff && s.aff.pg3], ["Posting Group 2 (G2)", s.pg2, s.aff && s.aff.pg2], ["Posting Group 1 (G1)", s.pg1, s.aff && s.aff.pg1]].filter(r => r[1] || r[2]);
    const hasAff = rows.some(r => r[2]);
    const parts = rows.filter(r => r[1]).map(r => `${r[0].replace(/ \(.*\)/, "")}: ${rng(r[1])}`);
    const rank = s.pg3 ? withPG3.filter(x => x.pg3[2] < s.pg3[2]).length : null;
    const same = s.pg3 ? withPG3.filter(x => x.pg3[2] === s.pg3[2] && x !== s).length : 0;
    const near = S.filter(x => x !== s && Math.abs(best(x) - best(s)) <= 2 && (!!x.ip === !!s.ip || !s.pg3)).sort((a, b) => Math.abs(best(a) - best(s)) - Math.abs(best(b) - best(s)) || (a.zone === s.zone ? -1 : 1) || a.name.localeCompare(b.name)).slice(0, 8);
    const zone = s.zone ? S.filter(x => x !== s && x.zone === s.zone).sort((a, b) => Math.abs(best(a) - best(s)) - Math.abs(best(b) - best(s)) || a.name.localeCompare(b.name)).slice(0, 8) : [];
    const link = x => `<li><a href="../${SL.get(x.name)}/">${esc(x.name)} <span>${esc(label(x))}</span></a></li>`;
    const what = [s.sap && "a Special Assistance Plan (SAP) school", s.ip && "offers the Integrated Programme"].filter(Boolean);
    const intro = `${s.name} is a ${nature(s)} secondary school ${zoneTxt(s)}${what.length ? `, and ${list(what.map((w, i) => (i === 0 && w.startsWith("a ") ? "is " + w : w)))}` : ""}. In the ${YEAR} Secondary 1 posting (for students starting Sec 1 in ${INTAKE}), its PSLE score range${hasAff ? " for non-affiliated students" : ""} was ${list(parts)}. The cut-off point is the last score in each range${s.pg3 ? `, so the G3 cut-off point was ${cop(s.pg3)}` : s.ip ? `, so the IP cut-off point was ${cop(s.ip)}` : ""}. A lower PSLE score is better.`;
    const title0 = `${s.name} Cut-Off Point ${YEAR}`;
    const title = (title0 + " (PSLE Score)").length <= 60 ? title0 + " (PSLE Score)" : title0;
    const desc = `${s.name} PSLE cut-off point for Sec 1 in ${INTAKE}: ${parts.slice(0, 2).join("; ")}. MOE ${YEAR} posting data${hasAff ? ", affiliated ranges" : ""} and similar schools.`;
    const faqs = [
      [`What is the cut-off point for ${s.name}?`, `In the ${YEAR} Secondary 1 posting, ${s.name}'s PSLE score range${hasAff ? " for non-affiliated students" : ""} was ${list(parts)}. The cut-off point is the last score admitted in each range.`],
      ...(hasAff ? [[`Is the cut-off different for affiliated students at ${s.name}?`, `Yes. Affiliated students who put ${s.name} as their first choice get priority, so their ranges were ${list(rows.filter(r => r[2]).map(r => `${r[0].replace(/ \(.*\)/, "")}: ${rng(r[2])}`))}.`]] : []),
      ...(s.sap ? [[`What do (D), (M) and (P) mean for ${s.name}?`, `${s.name} is a SAP school. The letters are Higher Chinese grades: Distinction, Merit and Pass. Students with the same PSLE score are ranked by their Higher Chinese grade.`]] : []),
      [`Will ${s.name}'s cut-off be the same next year?`, `Not exactly. Cut-off points depend on each year's PSLE results and school choices, and usually move by about 1 point. Use the ${YEAR} figures as a guide, not a promise.`],
      [`How can my child prepare for Sec 1 at ${s.name}?`, "Revise P5 and P6 fractions, ratio, percentage and algebra before Term 1, read every day, and keep up with homework from week 1. Our free Sec 1 notes and practice papers cover G1, G2 and G3."],
    ];
    const table = `<div class="table-wrap"><table class="sc-t"><caption class="sc-src">${esc(s.name)}: PSLE score range in the ${YEAR} Secondary 1 posting.</caption><thead><tr><th scope="col">Course</th><th scope="col">${hasAff ? "Non-affiliated" : "PSLE score range"}</th>${hasAff ? '<th scope="col">Affiliated</th>' : ""}<th scope="col">Cut-off point</th></tr></thead><tbody>${rows.map(([n, r, a]) => `<tr><th scope="row" style="font-weight:600">${n}</th><td class="c">${rng(r)}</td>${hasAff ? `<td class="c">${rng(a)}</td>` : ""}<td class="c"><b>${cop(r) || "–"}</b></td></tr>`).join("")}</tbody></table></div><p class="sc-src">${esc(SRC)}</p>`;
    const main = `${CSS}<section><div class="page-hero"><div class="wrap">
      ${crumbs(2, [["Secondary Schools", "secondary-schools/"], [s.name, null]])}
      <span class="eyebrow">${esc([s.zone ? s.zone + " zone" : "", s.nature, s.sap ? "SAP school" : "", s.ip ? "IP school" : ""].filter(Boolean).join(" · "))}</span>
      <h1>${esc(s.name)} Cut-Off Point ${YEAR}</h1>
      <p>MOE's PSLE score range for ${esc(s.name)} in the ${YEAR} Secondary 1 posting, the latest figures for Sec 1 in ${INTAKE}.</p>
    </div></div><div class="section"><div class="wrap narrow">
      <div class="rate-ans"><p><b>In short:</b> ${esc(intro)}</p></div>
      <h2>PSLE score range and cut-off point</h2>
      ${table}
      ${rank !== null ? `<h2>How competitive is ${esc(s.name)}?</h2><p>Of the ${withPG3.length} schools with a Posting Group 3 range in ${YEAR}, ${rank} had a lower (harder) G3 cut-off than ${esc(s.name)}${same ? ` and ${same} had the same cut-off of ${s.pg3[2]}` : ""}. See every school on the <a href="../../secondary-school-cut-off-points/">full cut-off points table</a>, or work out your child's score with the <a href="../../psle-score-calculator/">PSLE score calculator</a>.</p>` : ""}
      ${s.sap ? `<p>As a SAP school, ${esc(s.name)} shows Higher Chinese grades after some scores: D (Distinction), M (Merit) and P (Pass). Students with the same PSLE score are ranked by that grade.</p>` : ""}
      ${near.length ? `<h2>Schools with similar cut-off points</h2><ul class="sc-l">${near.map(link).join("")}</ul>` : ""}
      ${zone.length ? `<h2>Other ${esc(s.zone.toLowerCase())} zone schools</h2><ul class="sc-l">${zone.map(link).join("")}</ul>` : ""}
      <h2>Getting ready for Sec 1</h2>
      <ul>
        <li>Revise P5 and P6 fractions, ratio and percentage: Sec 1 Maths builds on them from the first weeks. Start with our free <a href="../../resources/sec-1-e-maths/">Sec 1 Maths notes</a>.</li>
        <li>Try a free <a href="../../resources/sec-1-maths-practice-papers/">Sec 1 Maths practice paper</a> at G1, G2 or G3, and the <a href="../../resources/english-practice-papers/sec-1/">Sec 1 English paper</a>.</li>
        <li>Read our guide to <a href="../../resources/preparing-for-secondary-1-after-posting-results/">preparing for Secondary 1 after the posting results</a>.</li>
      </ul>
      <h2>Frequently asked questions</h2>
      ${faqBlock(faqs)}
      ${cta(`Hi Tutor Trust SG, my child will be at ${s.name} for Sec 1 in ${INTAKE}. I'd like tutor options.\nSubjects: \nLocation: `, "school-wa")}
    </div></div></section>`;
    writeOut(`secondary-schools/${k}/index.html`, page({ depth: 2, nav: "tools", url, title, desc,
      lds: [crumbLD([["Secondary Schools", "/secondary-schools/"], [s.name, url]]),
        { "@context": "https://schema.org", "@type": "WebPage", "@id": BASE + url, url: BASE + url, name: title, description: desc, inLanguage: "en-SG", isPartOf: { "@id": BASE + "/#website" }, about: { "@type": "School", name: s.name, address: { "@type": "PostalAddress", addressCountry: "SG" } } },
        faqLD(faqs)], main }), ["content/settings/cut-off-points.json", "tools/build-schools.js"]);
  }

  /* hub */
  {
    const url = "/secondary-schools/", zones = ["North", "South", "East", "West"];
    const title = `Singapore Secondary Schools: Cut-Off Points ${YEAR} by Zone`;
    const desc = `All ${S.length} Singapore secondary schools with their ${YEAR} PSLE cut-off points, by zone: G1 to G3, IP, SAP and affiliated ranges. One page per school.`;
    const sorted = arr => arr.slice().sort((a, b) => a.name.localeCompare(b.name));
    const group = (h, arr) => arr.length ? `<h2 class="sc-z" id="${slug(h)}">${esc(h)}</h2><ul class="sc-l">${sorted(arr).map(x => `<li><a href="${SL.get(x.name)}/">${esc(x.name)} <span>${esc(label(x))}</span></a></li>`).join("")}</ul>` : "";
    const main = `${CSS}<section><div class="page-hero"><div class="wrap">
      ${crumbs(1, [["Secondary Schools", null]])}
      <span class="eyebrow">${S.length} schools · MOE ${YEAR} posting data</span>
      <h1>Singapore Secondary Schools and Cut-Off Points</h1>
      <p>Every secondary school's PSLE score range from the ${YEAR} Secondary 1 posting, the latest figures for Sec 1 in ${INTAKE}. Pick a school for its full range, affiliated cut-offs and similar schools.</p>
    </div></div><div class="section"><div class="wrap">
      <p><a href="../secondary-school-cut-off-points/">Full sortable cut-off table</a> · <a href="../psle-score-calculator/">PSLE score calculator</a> · <a href="../junior-colleges/">Junior colleges</a></p>
      ${zones.map(z => group(`${z} zone`, S.filter(s => s.zone === z))).join("")}
      ${group("Integrated Programme schools", S.filter(s => !s.zone))}
      <p class="sc-src">${esc(SRC)}</p>
    </div></div></section>`;
    writeOut("secondary-schools/index.html", page({ depth: 1, nav: "tools", url, title, desc,
      lds: [crumbLD([["Secondary Schools", url]]), { "@context": "https://schema.org", "@type": "CollectionPage", "@id": BASE + url, url: BASE + url, name: title, description: desc, inLanguage: "en-SG", isPartOf: { "@id": BASE + "/#website" } }], main }),
      ["content/settings/cut-off-points.json", "tools/build-schools.js"]);
  }

  /* ---------------- junior colleges ---------------- */
  const C = J.colleges, JY = J.jae, NEXT = +J.jae + 1;
  const JSL = new Map(C.map(c => [c.name, slug(c.name)]));
  const jr = c => c ? `${c.lo} to ${c.hi}${c.vacant ? "*" : ""}` : "–";
  const jbest = c => Math.min(...[c.science, c.arts, c.ib].filter(Boolean).map(x => x.hi));
  const jlab = x => x.science ? `Science cut-off ${x.science.hi}` : x.ib ? `IB cut-off ${x.ib.hi}` : `Arts cut-off ${x.arts.hi}`;
  const JSRC = `Source: MOE, ${NEXT} JAE course list (net L1R5 range for the ${JY} JAE). Checked by Tutor Trust SG on ${new Date(J.checked).toLocaleDateString("en-SG", { day: "numeric", month: "long", year: "numeric" })}. * Places were left after posting, so MOE shows the cut-off as 20.`;
  for (const c of C) {
    const k = JSL.get(c.name), url = `/junior-colleges/${k}/`;
    const rows = [["Science", c.science], ["Arts", c.arts], ["IB Diploma", c.ib]].filter(r => r[1]);
    const parts = rows.map(([n, r]) => `${n} ${jr(r)}${r.code ? ` (course ${r.code})` : ""}`);
    const near = C.filter(x => x !== c).sort((a, b) => Math.abs(jbest(a) - jbest(c)) - Math.abs(jbest(b) - jbest(c)) || a.name.localeCompare(b.name)).slice(0, 6);
    const title0 = `${c.name} Cut-Off Point ${JY}`;
    const title = (title0 + " (L1R5)").length <= 60 ? title0 + " (L1R5)" : title0;
    const desc = `${c.name} net L1R5 cut-off from the ${JY} JAE: ${rows.map(([n, r]) => `${n} ${r.lo}–${r.hi}`).join(", ")}. What it means for the ${NEXT} JAE, and similar JCs.`;
    const faqs = [
      [`What is the cut-off point for ${c.name}?`, `In the ${JY} JAE, ${c.name}'s net L1R5 range was ${list(parts)}. The cut-off point is the last (highest) score admitted.`],
      [`What L1R5 do I need for ${c.name}?`, `You need a gross L1R5 of 20 or better to be eligible for junior college, then a net L1R5 within the college's range. In ${JY}, ${c.name}'s highest admitted score was ${list(rows.map(([n, r]) => `${r.hi} for ${n}`))}.`],
      [`Will the cut-off be the same in ${NEXT}?`, `Not exactly. JC cut-offs move a little each year with the cohort's results and choices. Use the ${JY} figures as a guide.`],
    ];
    const main = `${CSS}<section><div class="page-hero"><div class="wrap">
      ${crumbs(2, [["Junior Colleges", "junior-colleges/"], [c.name, null]])}
      <span class="eyebrow">Junior college · ${JY} JAE data</span>
      <h1>${esc(c.name)} Cut-Off Point ${JY}</h1>
      <p>MOE's net L1R5 range for ${esc(c.name)} in the ${JY} Joint Admissions Exercise, the latest figures for the ${NEXT} JAE.</p>
    </div></div><div class="section"><div class="wrap narrow">
      <div class="rate-ans"><p><b>In short:</b> In the ${JY} JAE, ${esc(c.name)}'s net L1R5 range was ${esc(list(parts))}. A lower score is better. To be eligible for JC you need a gross L1R5 of 20 or better.</p></div>
      <div class="table-wrap"><table class="sc-t"><thead><tr><th scope="col">Course</th><th scope="col">Net L1R5 range</th><th scope="col">Cut-off</th></tr></thead><tbody>${rows.map(([n, r]) => `<tr><th scope="row" style="font-weight:600">${n}${r.code ? ` <small>(${r.code})</small>` : ""}</th><td class="c">${jr(r)}</td><td class="c"><b>${r.hi}${r.vacant ? "*" : ""}</b></td></tr>`).join("")}</tbody></table></div>
      <p class="sc-src">${esc(JSRC)}</p>
      <p>Work out your score with the free <a href="../../l1r5-calculator/">L1R5 and ELR2B2 calculator</a>, compare all JCs on the <a href="../../jc-cut-off-points/">JC cut-off points table</a>, and read our guide to <a href="../../resources/o-level-results-2027-jae-guide/">O-Level results day and the ${NEXT} JAE</a>.</p>
      <h2>JCs with similar cut-off points</h2><ul class="sc-l">${near.map(x => `<li><a href="../${JSL.get(x.name)}/">${esc(x.name)} <span>${jlab(x)}</span></a></li>`).join("")}</ul>
      <h2>Getting ready for JC1</h2>
      <ul><li>Revise Sec 4 A-Maths before H2 Maths starts: <a href="../../resources/jc1-maths/">free JC1 H2 Maths notes</a>.</li><li>Revise Sec 4 Chemistry and Physics for the H2 sciences: <a href="../../resources/jc1-chemistry/">JC1 Chemistry notes</a>.</li><li>Start General Paper reading early: <a href="../../resources/general-paper/">free GP notes</a>.</li></ul>
      <h2>Frequently asked questions</h2>
      ${faqBlock(faqs)}
      ${cta(`Hi Tutor Trust SG, my child is going to ${c.name} for JC1. I'd like tutor options.\nSubjects: \nLocation: `, "jc-wa")}
    </div></div></section>`;
    writeOut(`junior-colleges/${k}/index.html`, page({ depth: 2, nav: "tools", url, title, desc,
      lds: [crumbLD([["Junior Colleges", "/junior-colleges/"], [c.name, url]]),
        { "@context": "https://schema.org", "@type": "WebPage", "@id": BASE + url, url: BASE + url, name: title, description: desc, inLanguage: "en-SG", isPartOf: { "@id": BASE + "/#website" }, about: { "@type": "School", name: c.name, address: { "@type": "PostalAddress", addressCountry: "SG" } } },
        faqLD(faqs)], main }), ["content/settings/jc-cut-off-points.json", "tools/build-schools.js"]);
  }
  {
    const url = "/junior-colleges/";
    const title = `Singapore Junior Colleges: Cut-Off Points ${JY} (L1R5)`;
    const desc = `All ${C.length} Singapore junior colleges with their ${JY} JAE net L1R5 cut-off points for Science, Arts and IB. One page per JC, for the ${NEXT} JAE.`;
    const main = `${CSS}<section><div class="page-hero"><div class="wrap">
      ${crumbs(1, [["Junior Colleges", null]])}
      <span class="eyebrow">${C.length} JCs · MOE ${JY} JAE data</span>
      <h1>Singapore Junior Colleges and Cut-Off Points</h1>
      <p>Every JC's net L1R5 range from the ${JY} JAE, the latest figures for the ${NEXT} JAE.</p>
    </div></div><div class="section"><div class="wrap">
      <p><a href="../jc-cut-off-points/">Full JC cut-off table</a> · <a href="../l1r5-calculator/">L1R5 calculator</a> · <a href="../secondary-schools/">Secondary schools</a></p>
      <ul class="sc-l">${C.slice().sort((a, b) => a.name.localeCompare(b.name)).map(x => `<li><a href="${JSL.get(x.name)}/">${esc(x.name)} <span>${jlab(x)}</span></a></li>`).join("")}</ul>
      <p class="sc-src">${esc(JSRC)}</p>
    </div></div></section>`;
    writeOut("junior-colleges/index.html", page({ depth: 1, nav: "tools", url, title, desc,
      lds: [crumbLD([["Junior Colleges", url]]), { "@context": "https://schema.org", "@type": "CollectionPage", "@id": BASE + url, url: BASE + url, name: title, description: desc, inLanguage: "en-SG", isPartOf: { "@id": BASE + "/#website" } }], main }),
      ["content/settings/jc-cut-off-points.json", "tools/build-schools.js"]);
  }
  return { secondary: [...SL.values()].map(k => `secondary-schools/${k}/`), jc: [...JSL.values()].map(k => `junior-colleges/${k}/`) };
};
