/* Data reports built from Tutor Trust SG's own first-party data (content/reports/*.json):
   a page with findings and charts, a free CSV, and Dataset + Report schema so journalists and AI answers can cite it. */
const fs = require("fs");
const path = require("path");

module.exports = function ({ ROOT, OUT, BASE, esc, page, writeOut, crumbs, crumbLD, waLink, WA_ICON, ORG }) {
  const D = JSON.parse(fs.readFileSync(path.join(ROOT, "content/reports/december-2026-study-trends.json"), "utf8"));
  const url = `/reports/${D.slug}/`;
  const N = D.downloads;
  const pct = v => Math.round((v / N) * 100);
  const fmt = n => n.toLocaleString("en-SG");
  const get = (list, name) => (list.find(r => r[0].startsWith(name)) || [0, 0])[1];

  const sec1 = get(D.byLevel, "Sec 1"), p6 = get(D.byLevel, "P6");
  const maths = get(D.bySubject, "Maths"), sci = get(D.bySubject, "Science"), eng = get(D.bySubject, "English"), zh = get(D.bySubject, "Chinese");
  const top = D.top[0];
  const g1 = get(D.sec1Papers, "G1"), g3 = get(D.sec1Papers, "G3");
  const notes = get(D.byKind, "Topic notes");
  const st = n => get(D.byStage, n);
  const sg = D.countries[0][1];

  const findings = [
    `Secondary 1 was the most-downloaded level: ${fmt(sec1)} of ${fmt(N)} downloads (${pct(sec1)}%), ahead of Primary 6 (${fmt(p6)}, ${pct(p6)}%). Most of them were Sec 1 Maths notes on percentage, mensuration and algebra, and the Sec 1 practice papers.`,
    `The single most-downloaded resource was our PSLE Science guide to answering open-ended questions: ${top[2]} downloads, ${pct(top[2])}% of the total.`,
    `Maths (${pct(maths)}%) and Science (${pct(sci)}%) made up two-thirds of all downloads. English was ${pct(eng)}% and Chinese ${pct(zh)}%.`,
    `By stage, families of secondary students made ${pct(st("Secondary"))}% of downloads, upper primary (P5–P6) ${pct(st("Upper primary"))}%, lower primary (P1–P4) ${pct(st("Lower primary"))}% and junior college ${pct(st("Junior college"))}%.`,
    `Among Sec 1 Maths practice papers, the G1 paper was downloaded ${g1} times, more than twice as often as the G3 paper (${g3}).`,
    `Topic notes made up ${pct(notes)}% of downloads and full exam-style practice papers ${100 - pct(notes)}%.`,
    `In Google searches from Singapore that showed our pages, the most common study themes were Secondary 1 posting, writing and composition, comprehension and oral.`,
  ];

  const bars = (list, cap, unit = "downloads") => {
    const max = Math.max(...list.map(r => r[1]));
    return `<figure class="sr-fig"><figcaption>${esc(cap)}</figcaption><ul class="sr-bars">${list.filter(r => r[1] > 0 && r[0] !== "Other").map(([k, v]) => `<li><span class="sr-k">${esc(k)}</span><span class="sr-track"><span class="sr-bar" style="width:${Math.max(2, (v / max) * 100).toFixed(1)}%"></span></span><span class="sr-v">${fmt(v)}${unit === "downloads" ? ` <small>(${pct(v)}%)</small>` : ""}</span></li>`).join("")}</ul></figure>`;
  };

  // CSV: every breakdown in one tidy file
  const csv = [["breakdown", "category", "downloads", "share_of_downloads_pct"]];
  for (const [name, list] of [["stage", D.byStage], ["level", D.byLevel], ["subject", D.bySubject], ["resource_type", D.byKind], ["sec1_maths_paper_course", D.sec1Papers]])
    for (const [k, v] of list) csv.push([name, k, v, ((v / N) * 100).toFixed(1)]);
  for (const [t, u, v] of D.top) csv.push(["top_resource", `${t} (${BASE}${u})`, v, ((v / N) * 100).toFixed(1)]);
  const CSV = "data/tutortrust-study-trends-december-2026.csv";
  fs.mkdirSync(path.join(OUT, "data"), { recursive: true });
  fs.writeFileSync(path.join(OUT, CSV), csv.map(r => r.map(v => /[",]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : v).join(",")).join("\n") + "\n");

  const faqs = [
    ["What did Singapore students study most in December 2026?", `On tutortrust.sg, Secondary 1 Maths and PSLE Science were the most-downloaded free resources. Sec 1 was the top level with ${pct(sec1)}% of ${fmt(N)} downloads, and the PSLE Science guide to open-ended answers was the top single resource.`],
    ["Which subjects did families download most?", `Maths (${pct(maths)}%), Science (${pct(sci)}%), English (${pct(eng)}%) and Chinese (${pct(zh)}%), out of ${fmt(N)} downloads.`],
    ["Where does this data come from?", `From Google Analytics 4 on tutortrust.sg: every click on a PDF download button (${fmt(N)} downloads by ${fmt(D.users)} users, ${D.period}), grouped by level and subject. The search section uses Google Search Console data for Singapore. No personal data was used.`],
    ["Can I use or quote this data?", `Yes. It is free to use under a Creative Commons Attribution 4.0 licence. Please credit "Tutor Trust SG, What Singapore Students Studied in December 2026" and link to this page.`],
  ];

  const main = `<section><div class="page-hero"><div class="wrap">
    ${crumbs(2, [["Free Resources", "resources/"], ["December 2026 study trends", null]])}
    <span class="eyebrow">Report · Published 29 December 2026</span>
    <h1>${esc(D.title)}</h1>
    <p>What ${fmt(D.users)} families downloaded from Tutor Trust SG's free notes and practice papers over the year-end holidays: ${fmt(N)} downloads by level, subject and topic, with free data to download.</p>
  </div></div>
  <div class="section"><div class="wrap narrow">
    <div class="rate-ans" style="margin-bottom:26px"><h2 style="font-size:1.2rem">Key findings</h2><ol style="margin:0;padding-left:20px;line-height:1.65">${findings.map(f => `<li>${esc(f)}</li>`).join("")}</ol></div>

    <h2 id="levels">Downloads by level</h2>
    <p>Sec 1 and P6 together made up ${pct(sec1 + p6)}% of downloads. Both point to families getting ready for a big year: most likely children who have just finished the PSLE and start Sec 1 in January, and P5 children heading into the PSLE year.</p>
    ${bars(D.byLevel, `Free resource downloads by level, ${D.periodShort} (n = ${fmt(N)}).`)}

    <h2 id="subjects">Downloads by subject</h2>
    ${bars(D.bySubject, `Free resource downloads by subject, ${D.periodShort} (n = ${fmt(N)}).`)}
    <p>Among mother tongue languages, Chinese had ${zh} downloads, Tamil ${get(D.bySubject, "Tamil")} and Malay ${get(D.bySubject, "Malay")}.</p>

    <h2 id="stages">Downloads by stage</h2>
    ${bars(D.byStage, `Free resource downloads by stage of school, ${D.periodShort} (n = ${fmt(N)}).`)}

    <h2 id="top">The 10 most-downloaded resources</h2>
    <div class="table-wrap"><table class="rr-table"><caption>Most-downloaded free resources on tutortrust.sg, ${D.periodShort}.</caption>
      <thead><tr><th scope="col">#</th><th scope="col">Resource</th><th scope="col">Downloads</th></tr></thead>
      <tbody>${D.top.map(([t, u, v], i) => `<tr><td>${i + 1}</td><td><a href="../..${u}">${esc(t)}</a></td><td>${v}</td></tr>`).join("")}</tbody></table></div>
    <p>Six of the top 10 are Secondary 1 resources.</p>

    <h2 id="sec1">Secondary 1: families are preparing early</h2>
    <p>The 2026 Secondary 1 posting results came out on 18 December, and many families used the rest of the holidays to look ahead. Sec 1 Maths notes on percentage (28 downloads), perimeter, area and volume (24) and basic algebra (21) were the most popular Sec 1 topics, along with the Sec 1 English and Chinese practice papers.</p>
    <p>Under Full Subject-Based Banding, Sec 1 students take each subject at G1, G2 or G3. The G1 Sec 1 Maths practice paper was downloaded ${g1} times, compared with ${g3} for the G3 paper, which suggests families of G1 students are actively looking for material at their child's level.</p>

    <h2 id="psle-science">PSLE Science: open-ended answers are the biggest worry</h2>
    <p>Our guide to answering PSLE Science open-ended questions had ${top[2]} downloads on its own, as many as all Chinese resources put together. Open-ended questions carry a large share of PSLE Science marks, and answers lose marks when they miss the key words or the cause-and-effect link. Read the <a href="../..${top[1]}">PSLE Science answering guide</a> or see our <a href="../../resources/psle-science-common-mistakes/">common PSLE Science mistakes</a>.</p>

    <h2 id="search">What Singapore families searched for</h2>
    <p>Google Search Console shows the searches in which our pages appeared. From Singapore, 30 November to 27 December 2026, our pages appeared ${fmt(D.search.impressions)} times. Among the top 1,000 searches, the most common study themes were:</p>
    ${bars(D.search.themes.map(([k, n, v]) => [k, v]), "Singapore search impressions for tutortrust.sg pages, by theme (top 1,000 queries).", "impressions")}
    <p>Comprehension searches were split between English (${D.search.comprehension[0][1]} impressions) and Chinese (${D.search.comprehension[1][1]}). Search data only covers searches where our pages appeared, so it shows what our visitors look for, not all of Singapore.</p>

    <h2 id="parents">What this means for parents</h2>
    <ul>
      <li><b>Starting Sec 1 in 2027?</b> Sec 1 Maths builds on P5–P6 fractions, ratio and percentage. A few weeks of revision now makes Term 1 much easier. Start with our free <a href="../../resources/sec-1-e-maths/">Sec 1 Maths notes</a> and <a href="../../resources/sec-1-maths-practice-papers/">Sec 1 practice papers</a> at G1, G2 or G3.</li>
      <li><b>PSLE in 2027?</b> Practise open-ended Science answers early, using the key words for each topic and a clear cause-and-effect chain. Try the free <a href="../../resources/psle-practice-papers/science/">PSLE Science practice paper</a>.</li>
      <li><b>Mother tongue:</b> composition and comprehension are where most families look for help. See our free <a href="../../resources/p6-chinese/">P6 Chinese</a>, <a href="../../resources/p6-malay/">P6 Malay</a> and <a href="../../resources/p6-tamil/">P6 Tamil</a> notes.</li>
    </ul>

    <h2 id="method">How this data was put together</h2>
    <p><b>Downloads:</b> ${esc(D.source_downloads)}, ${esc(D.period)}. ${fmt(N)} downloads by ${fmt(D.users)} users across ${D.pagesWithDownloads} pages, an average of ${(N / D.users).toFixed(1)} downloads per user. About ${fmt(sg)} downloads (${pct(sg)}%) came from Singapore; the rest came mostly from India, Malaysia and Vietnam. Each download was grouped by the level and subject of the page it came from. "Users" are counted by Google Analytics per browser and device, so one family on two devices counts twice.</p>
    <p><b>Search:</b> ${esc(D.source_search)}, grouped by theme using the words in each search. Google does not show rare searches, so the top 1,000 queries cover ${fmt(D.search.topQueriesImpressions)} of the ${fmt(D.search.impressions)} impressions.</p>
    <p>No personal data was collected or used for this report.</p>
    <div class="card card-pad" style="margin:22px 0">
      <h3 style="margin:0 0 8px;font-size:1.05rem">Download and cite this data</h3>
      <p style="margin:0 0 10px"><a class="btn btn-outline" href="../../${CSV}" download>Download the data (CSV)</a></p>
      <p style="margin:0;font-size:.92rem">Free to use under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Please cite as: <em>Tutor Trust SG (2026). What Singapore Students Studied in December 2026. ${BASE}${url}</em>. Media enquiries: <a href="mailto:hello@tutortrust.sg">hello@tutortrust.sg</a>.</p>
    </div>

    <h2 id="faq">Frequently asked questions</h2>
    <div class="faq-list">${faqs.map(([q, a]) => `<details class="faq-d"><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("")}</div>
    <div class="card card-pad" style="margin-top:24px">
      <h2 style="font-size:1.15rem;margin:0 0 8px">Want a tutor for the year ahead?</h2>
      <p style="margin:0 0 14px">Tutor profiles within 24 hours, $0 agency fee, and you pay nothing until after the 2nd lesson.</p>
      <a class="btn btn-wa" href="${waLink("Hi Tutor Trust SG, I read your December 2026 study trends report. I'd like tutor options for my child.\nLevel and subject: \nLocation: ")}" target="_blank" rel="noopener" data-cta="study-report-wa">${WA_ICON} WhatsApp us</a>
    </div>
  </div></div></section>
<style>.sr-fig{margin:10px 0 22px}.sr-fig figcaption{font-size:.88rem;color:var(--muted,#555);margin-bottom:8px}.sr-bars{list-style:none;margin:0;padding:0}.sr-bars li{display:grid;grid-template-columns:minmax(120px,34%) 1fr auto;gap:10px;align-items:center;padding:5px 0;font-size:.93rem}.sr-k{line-height:1.25}.sr-track{background:#eef2fb;border-radius:6px;height:14px;overflow:hidden}.sr-bar{display:block;height:100%;background:#1f3c88;border-radius:6px}.sr-v{font-variant-numeric:tabular-nums;white-space:nowrap}.sr-v small{color:var(--muted,#666)}.table-wrap{overflow-x:auto}.rr-table{width:100%;border-collapse:collapse;font-size:.93rem;margin:6px 0 10px}.rr-table th,.rr-table td{padding:9px 10px;border-bottom:1px solid var(--line);text-align:left}.rr-table caption{text-align:left;font-size:.88rem;color:var(--muted,#555);padding-bottom:6px}</style>`;

  const dataset = { "@context": "https://schema.org", "@type": "Dataset", "@id": BASE + url + "#dataset", name: D.title,
    description: `Free study resource downloads on tutortrust.sg in December 2026 by level, subject, stage and resource type (${N} downloads by ${D.users} users), plus Singapore search themes.`,
    url: BASE + url, creator: { "@id": BASE + "/#organization" }, publisher: { "@id": BASE + "/#organization" }, license: "https://creativecommons.org/licenses/by/4.0/", isAccessibleForFree: true,
    temporalCoverage: "2026-11-30/2026-12-28", spatialCoverage: { "@type": "Place", name: "Singapore" }, dateModified: D.published, inLanguage: "en-SG",
    keywords: ["Singapore students", "Secondary 1", "PSLE Science", "study trends", "free notes downloads", "education data Singapore"],
    variableMeasured: ["Downloads", "Share of downloads (%)", "Search impressions"],
    distribution: [{ "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: BASE + "/" + CSV }] };
  const report = { "@context": "https://schema.org", "@type": "Report", headline: D.title, url: BASE + url, datePublished: D.published + "T09:00:00+08:00", dateModified: D.published + "T09:00:00+08:00",
    author: { "@id": BASE + "/#organization" }, publisher: { "@id": BASE + "/#organization" }, about: ["Education in Singapore", "Secondary 1", "PSLE"], isBasedOn: BASE + "/" + CSV };
  const faqLD = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };

  writeOut(`reports/${D.slug}/index.html`, page({ depth: 2, nav: "resources", url,
    title: "What Singapore Students Studied in December 2026 (Report)",
    desc: `Sec 1 Maths and PSLE Science topped ${fmt(N)} free resource downloads by ${fmt(D.users)} families in December 2026. Findings by level and subject, plus free data.`,
    lds: [crumbLD([["Free Resources", "/resources/"], ["December 2026 study trends", url]]), dataset, report, faqLD], main }),
    ["content/reports/december-2026-study-trends.json", "tools/build-reports.js"]);

  return { url, title: D.title, findings, csv: CSV };
};
