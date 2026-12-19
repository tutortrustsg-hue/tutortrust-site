/* Free exam-style practice papers (PDF downloads with answer keys).
   /resources/sec-1-maths-practice-papers/  Sec 1 G1, G2, G3 Maths: Paper 1 + Paper 2 and an answer key for each.
   Files: downloads/sec-1-maths-practice-papers/*.pdf, previews: images/papers/*.webp */
module.exports = ({ ROOT, BASE, esc, page, writeOut, crumbs, crumbLD, waLink, WA_ICON, ORG }) => {
  const fs = require("fs"), path = require("path");
  const DIR = "downloads/sec-1-maths-practice-papers";
  const size = f => { try { return Math.round(fs.statSync(path.join(ROOT, f)).size / 1024) + " KB"; } catch (e) { return ""; } };
  const url = "/resources/sec-1-maths-practice-papers/";
  const N = "../sec-1-e-maths/";
  const T = (slug, label) => `<a href="${N}${slug}/">${label}</a>`;
  const PAPERS = [
    { g: "G3", name: "Sec 1 G3 Maths", was: "formerly Express", color: "#1f3c88",
      who: "For students taking Mathematics at G3, the level that leads to the O-Level-equivalent SEC G3 exam.",
      topics: [T("primes-hcf-lcm", "Primes, HCF and LCM"), T("integers-rational-real-numbers", "Integers and real numbers"), T("approximation-estimation", "Approximation and estimation"), T("basic-algebra", "Algebra and factorisation"), T("linear-equations", "Linear equations"), T("number-patterns", "Number patterns"), T("percentage", "Percentage"), T("ratio-rate-speed", "Ratio, rate and speed"), T("angles-triangles-polygons", "Angles, parallel lines and polygons"), "Geometrical construction", T("linear-graphs-gradient", "Linear graphs"), T("mensuration", "Perimeter, area, prisms and cylinders"), T("data-handling", "Data handling")],
      style: "16 short questions in Paper 1 and 8 longer structured questions in Paper 2, ending with a real-life question on choosing a mobile plan." },
    { g: "G2", name: "Sec 1 G2 Maths", was: "formerly Normal (Academic)", color: "#0f766e",
      who: "For students taking Mathematics at G2. It covers the same core topics as G3 with more scaffolding and without graphs or constructions.",
      topics: [T("primes-hcf-lcm", "Primes, HCF and LCM"), T("integers-rational-real-numbers", "Integers and negative numbers"), T("approximation-estimation", "Rounding and estimation"), T("basic-algebra", "Simplifying, expanding and factorising"), T("linear-equations", "Linear equations"), T("number-patterns", "Number patterns"), T("percentage", "Percentage, discount and GST"), T("ratio-rate-speed", "Ratio, rate and speed"), T("angles-triangles-polygons", "Angles, parallel lines and triangles"), T("mensuration", "Area, circles, prisms and cylinders"), T("data-handling", "Bar graphs and pie charts")],
      style: "21 short questions in Paper 1 and 15 questions in Paper 2, including a longer question on cylinders packed in a box." },
    { g: "G1", name: "Sec 1 G1 Maths", was: "formerly Normal (Technical)", color: "#b45309",
      who: "For students taking Mathematics at G1. Questions use everyday contexts such as shopping, bus fares, floor plans and fish tanks.",
      topics: ["Whole numbers, fractions and decimals", "Factors, multiples and primes", T("percentage", "Percentage, discount and GST"), T("ratio-rate-speed", "Ratio and rate"), T("basic-algebra", "Simple algebra"), T("angles-triangles-polygons", "Angles and triangles"), "Line and rotational symmetry", T("mensuration", "Perimeter, area and volume"), T("data-handling", "Pictograms and bar graphs")],
      style: "22 short questions in Paper 1 and 15 questions in Paper 2, with two longer real-life questions on tiling a room and filling a fish tank." },
  ].map(p => { const l = p.g.toLowerCase();
    return { ...p, l, pdf: `${DIR}/sec-1-${l}-maths-practice-paper.pdf`, key: `${DIR}/sec-1-${l}-maths-answer-key.pdf`, cover: `images/papers/sec-1-${l}-maths-cover.webp`, inside: `images/papers/sec-1-${l}-maths-page.webp` }; });
  if (!PAPERS.every(p => fs.existsSync(path.join(ROOT, p.pdf)))) return { llms: "" };

  const FAQS = [
    ["Are these real school exam papers?", "No. Every question was written by Tutor Trust SG for these papers. They follow the MOE Secondary 1 Mathematics syllabus for G1, G2 and G3 and the format of recent school end-of-year exams (Paper 1 and Paper 2, 50 marks each, 1 hour 15 minutes each, calculators allowed), so they feel like the real thing without copying any school's paper."],
    ["Which paper should my child do: G1, G2 or G3?", "Use the level your child takes Mathematics at in school. Under Full Subject-Based Banding, Sec 1 students can take Maths at G1, G2 or G3 depending on their PSLE Maths result and posting. If your child is moving up a level, try the higher paper as well."],
    ["Are the answers included?", "Yes. Each level has a separate answer key with the final answers, short working and the mark scheme (method and accuracy marks), plus model answers for the graph, construction and symmetry questions. Print the paper on its own so your child cannot see the answers."],
    ["When should my child do these papers?", "They cover the full Sec 1 syllabus, so they suit end-of-year revision in October, or a check at the start of Sec 2 to find gaps. Sit each paper in one go with a timer (1 hour 15 minutes) for a realistic score."],
    ["How do I print the papers?", "Print on A4 at 100% or \"actual size\". This matters for the G3 graph and construction questions, where the 8 cm line and the grid must print at the right size."],
    ["Are the papers free?", "Yes. All six PDFs are free to download and print for personal practice, with no sign-up. Please don't resell them or share them as your own."],
  ];
  const fmt = `<div class="pp-fmt"><table class="rate-table"><caption class="sr-only">Format of each practice paper</caption><thead><tr><th scope="col"></th><th scope="col">Paper 1</th><th scope="col">Paper 2</th></tr></thead><tbody>
    <tr><th scope="row">Marks</th><td>50</td><td>50</td></tr><tr><th scope="row">Time</th><td>1 h 15 min</td><td>1 h 15 min</td></tr>
    <tr><th scope="row">Calculator</th><td>Allowed</td><td>Allowed</td></tr><tr><th scope="row">Question type</th><td>Short questions, 1 to 4 marks each</td><td>Longer structured questions, ending with a real-life problem</td></tr></tbody></table></div>`;
  const card = p => `<article class="pp-card" id="${p.l}" style="--c:${p.color}">
      <a class="pp-cover" href="../../${p.pdf}" download data-cta="paper-${p.l}-cover"><img src="../../${p.cover}" width="420" height="594" loading="lazy" alt="Cover of the Tutor Trust SG ${esc(p.name)} practice paper"></a>
      <div class="pp-body">
        <span class="pp-tag">${p.g} · ${esc(p.was)}</span>
        <h2><a href="${p.l}/" style="color:inherit;text-decoration:none">${esc(p.name)} Practice Papers</a></h2>
        <p>${esc(p.who)} ${esc(p.style)}</p>
        <div class="pp-btns">
          <a class="btn btn-gold" href="../../${p.pdf}" download data-cta="paper-${p.l}">Download Paper 1 and 2 (PDF, ${size(p.pdf)})</a>
          <a class="btn btn-outline" href="../../${p.key}" download data-cta="paper-${p.l}-key">Answer key (PDF, ${size(p.key)})</a>
        </div>
        <a class="pp-more" href="${p.l}/" data-cta="paper-${p.l}-page">See every question topic and 3 worked solutions →</a>
        <details class="pp-topics"><summary>Topics tested (${p.topics.length})</summary><ul>${p.topics.map(t => `<li>${t}</li>`).join("")}</ul></details>
      </div>
    </article>`;
  const answer = "Free Sec 1 Maths practice papers with answers, for G1, G2 and G3. Each level has Paper 1 and Paper 2 (50 marks each, 1 hour 15 minutes each, calculators allowed) in the format of recent Singapore school end-of-year exams, and a separate answer key with working and the mark scheme. All questions are original and follow the MOE Secondary 1 Mathematics syllabus.";
  const main = `<style>
.pp-grid{display:grid;gap:22px;margin-top:26px}
.pp-card{display:grid;grid-template-columns:190px 1fr;gap:24px;background:#fff;border:1px solid var(--line);border-top:5px solid var(--c);border-radius:var(--radius);padding:22px;box-shadow:var(--shadow)}
.pp-cover img{width:100%;height:auto;border:1px solid var(--line);border-radius:6px;display:block;box-shadow:0 6px 18px rgba(18,26,51,.12)}
.pp-tag{display:inline-block;font-size:.78rem;font-weight:800;letter-spacing:.04em;color:var(--c);background:color-mix(in srgb,var(--c) 10%,#fff);padding:4px 10px;border-radius:99px}
.pp-body h2{margin:8px 0 8px;font-size:1.35rem}
.pp-btns{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0 6px}
.pp-more{display:inline-block;font-weight:700;color:var(--c);margin:4px 0 2px}.pp-topics summary{cursor:pointer;font-weight:700;color:var(--c);margin-top:6px}
.pp-topics ul{columns:2;margin:8px 0 0;padding-left:18px;font-size:.95rem}
.pp-fmt{margin:6px 0 0}
.pp-peek{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:14px}
.pp-peek img{width:100%;height:auto;border:1px solid var(--line);border-radius:6px}
.pp-peek figcaption{font-size:.85rem;color:var(--muted);text-align:center;margin-top:4px}
@media(max-width:640px){.pp-card{grid-template-columns:1fr}.pp-cover{max-width:200px}.pp-topics ul{columns:1}.pp-peek{grid-template-columns:1fr 1fr}}
</style>
  <section class="page-hero"><div class="wrap">
    ${crumbs(2, [["Resources", "resources/"], ["Sec 1 E-Maths Notes", "resources/sec-1-e-maths/"], ["Sec 1 Maths Practice Papers"]])}
    <h1>Free Sec 1 Maths Exam Practice Papers (G1, G2, G3) with Answers</h1>
    <p>End-of-year style papers for Secondary 1 Mathematics at every level. Download, print and time it like the real exam. Free, no sign-up.</p>
  </div></section>
  <section class="section"><div class="wrap">
    <div class="answer-box"><h2>What's in these Sec 1 Maths papers?</h2><p>${esc(answer)}</p></div>
    <div class="pp-grid">${PAPERS.map(card).join("\n")}</div>
  </div></section>
  <section class="section white"><div class="wrap narrow">
    <div class="section-head"><span class="eyebrow">Paper format</span><h2 id="format">Same format as school end-of-year exams</h2>
      <p class="lead">We modelled the papers on the Sec 1 end-of-year exam formats that schools published for 2025 and 2026. All three levels use this layout.</p></div>
    ${fmt}
    <div class="pp-peek">${PAPERS.map(p => `<figure><img src="../../${p.inside}" width="420" height="594" loading="lazy" alt="A page from the ${esc(p.name)} practice paper"><figcaption>Inside the ${p.g} paper</figcaption></figure>`).join("")}</div>
  </div></section>
  <section class="section"><div class="wrap narrow">
    <div class="section-head"><span class="eyebrow">How to use them</span><h2 id="how-to-use">Get the most out of each paper</h2></div>
    <ol class="factor-list bt-steps">
      <li><div><h3><span class="f-num">1.</span> Sit it like the real exam</h3><p>Print at 100% on A4. Give 1 hour 15 minutes for each paper, with a calculator and no notes.</p></div></li>
      <li><div><h3><span class="f-num">2.</span> Mark with the answer key</h3><p>Award method marks for correct working even if the final answer is wrong. This is how school teachers mark.</p></div></li>
      <li><div><h3><span class="f-num">3.</span> Fix the weak topics</h3><p>Look up each topic you lost marks on in our <a href="${N}">free Sec 1 Maths notes</a>, then redo those questions a week later.</p></div></li>
      <li><div><h3><span class="f-num">4.</span> Get help if marks stay low</h3><p>If your child scores under 30 out of 50, or keeps losing marks on the same topic, a few weeks of 1-to-1 help can close the gaps before the next exam.</p></div></li>
    </ol>
  </div></section>
  <section class="section white" id="faq"><div class="wrap narrow">
    <div class="section-head"><span class="eyebrow">FAQ</span><h2>Sec 1 Maths Practice Papers: Common Questions</h2></div>
    <div class="faq-list">
${FAQS.map(([q, a]) => `      <details class="faq-d"><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("\n")}
    </div>
  </div></section>
  <section class="section"><div class="wrap">
    <div class="callout"><div><h3>Want a tutor to go through the mistakes?</h3><p>We match Sec 1 students with vetted Maths tutors at home or online, usually within 24 hours. Free for parents, with $0 agency fees.</p></div>
      <div class="btn-row"><a class="btn btn-wa" href="${waLink("Hi Tutor Trust SG, I downloaded your Sec 1 Maths practice papers. I'd like a Maths tutor for my child.\nLevel (G1/G2/G3): ")}" target="_blank" rel="noopener" data-cta="papers-wa">${WA_ICON}<span>WhatsApp us</span></a><a class="btn btn-outline" href="../../contact/" data-cta="papers-form">Request a Tutor</a></div></div>
  </div></section>`;
  const title = "Free Sec 1 Maths Exam Practice Papers (G1, G2, G3) | Tutor Trust SG";
  const desc = "Free Sec 1 Maths exam practice papers for G1, G2 and G3 with answer keys. Paper 1 and 2 in the school end-of-year format, 50 marks each. Printable PDFs.";
  const doc = (p, kind, file) => ({ "@type": "DigitalDocument", name: `${p.name} ${kind}`, encodingFormat: "application/pdf", url: BASE + "/" + file });
  writeOut("resources/sec-1-maths-practice-papers/index.html", page({ depth: 2, nav: "resources", title, desc, url, cms: "collections/pages/entries/page-resources",
    ogImage: BASE + "/" + PAPERS[0].cover,
    lds: [crumbLD([["Resources", "/resources/"], ["Sec 1 E-Maths Notes", "/resources/sec-1-e-maths/"], ["Sec 1 Maths Practice Papers", url]]),
      { "@context": "https://schema.org", "@type": "CollectionPage", name: "Free Sec 1 Maths Exam Practice Papers (G1, G2, G3)", url: BASE + url, description: answer, inLanguage: "en-SG", publisher: ORG,
        mainEntity: { "@type": "ItemList", itemListElement: PAPERS.map((p, i) => ({ "@type": "ListItem", position: i + 1, item: {
          "@type": "LearningResource", name: `${p.name} Practice Papers (Paper 1 and Paper 2)`, url: `${BASE}${url}${p.l}/`, image: BASE + "/" + p.cover,
          learningResourceType: "Practice exam", educationalLevel: `Secondary 1 (${p.g})`, about: "Mathematics", inLanguage: "en-SG", isAccessibleForFree: true,
          teaches: p.topics.map(t => t.replace(/<[^>]+>/g, "")), timeRequired: "PT2H30M", provider: ORG, author: ORG,
          educationalAlignment: { "@type": "AlignmentObject", alignmentType: "educationalSubject", targetName: `MOE Secondary 1 Mathematics (${p.g})` },
          hasPart: [doc(p, "Practice Paper 1 and 2", p.pdf), doc(p, "Answer Key", p.key)] } })) } },
      { "@context": "https://schema.org", "@type": "FAQPage", url: BASE + url, mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }],
    main }), ["tools/build-papers.js", ...PAPERS.flatMap(p => [p.pdf, p.key])]);

  /* ---------- one page per level: question-by-question topics + 3 worked questions (AEO/GEO) ---------- */
  const DATA = JSON.parse(fs.readFileSync(path.join(ROOT, "content/papers/sec-1-maths.json"), "utf8"));
  const plain = h => String(h).replace(/<span class="fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, (m, a, b) => { const w = x => /\s/.test(x.replace(/<[^>]+>/g, "").trim()) ? `(${x})` : x; return ` ${w(a)}/${w(b)} `; }).replace(/√<span class="ov">(.*?)<\/span>/g, "√($1)")
    .replace(/<sup>(.*?)<\/sup>/g, "^$1").replace(/<br\s*\/?>/g, " ").replace(/<\/(td|th)>/g, " ").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  const LEVEL_FAQ = {
    G3: [["What topics are tested in the Sec 1 G3 Maths end-of-year exam?", "Most schools test the whole Sec 1 G3 syllabus: primes, HCF and LCM; integers and real numbers; approximation and estimation; algebra and factorisation; linear equations; number patterns; percentage; ratio, rate and speed; angles, parallel lines and polygons; geometrical construction; linear graphs; perimeter, area, volume and surface area of prisms and cylinders; and data handling. Check your school's exam topic list, because some schools leave out the last chapters."],
         ["Is G3 Maths the same as Express Maths?", "Yes, broadly. Under Full Subject-Based Banding, G3 is the level that used to be called Express. G3 Mathematics leads to the SEC Mathematics exam at G3 level, which is equivalent to the old O-Level E-Maths."],
         ["How long is the Sec 1 G3 Maths exam?", "It depends on the school. A common format is two papers of 50 marks each, 1 hour 15 minutes each, with calculators allowed. These practice papers use that format."]],
    G2: [["What topics are tested in the Sec 1 G2 Maths end-of-year exam?", "Typical topics are factors, primes, HCF and LCM; negative numbers; rounding and estimation; algebra (simplifying, expanding, factorising, substitution); linear equations; number patterns; percentage; ratio, rate and speed; angles, parallel lines and triangles; perimeter, area, volume and surface area; and bar graphs and pie charts. Check your school's topic list."],
         ["What is the difference between G2 and G3 Maths in Sec 1?", "G2 covers most of the same core topics as G3 but with more guided questions and fewer multi-step problems. In Sec 1, G2 usually leaves out harder parts such as linear graphs and geometrical construction. G2 replaces what used to be Normal (Academic) Maths."],
         ["Can a G2 student try the G3 paper?", "Yes. If your child is doing well in G2 and may move up a level, the G3 paper is a good stretch test. Under Full SBB, schools can let students take a subject at a higher level based on their results."]],
    G1: [["What topics are tested in the Sec 1 G1 Maths end-of-year exam?", "G1 Maths focuses on numbers and the four operations, fractions, decimals and percentages, ratio and rate, simple algebra, angles, symmetry, perimeter, area and volume, and reading statistical charts. Questions are usually set in real-life contexts such as shopping, travel and home projects."],
         ["What is G1 Maths?", "G1 is the foundational level of Mathematics under Full Subject-Based Banding. It replaces what used to be Normal (Technical) Maths and focuses on practical, everyday Maths skills."],
         ["How can my child do better in G1 Maths?", "Practise reading the question carefully, write the working for every step, check units (cm, m, litres, $) and use the calculator well. Doing a full paper under time, then redoing the wrong questions a week later, is one of the fastest ways to improve."]],
  };
  for (const p of PAPERS) {
    const D = DATA[p.g]; const lu = `${url}${p.l}/`;
    const others = PAPERS.filter(o => o !== p);
    const qtable = pp => `<div class="pp-qt"><table class="rate-table"><caption>${p.name} practice ${pp.name}: what each question tests</caption><thead><tr><th scope="col">Qn</th><th scope="col">Topic</th><th scope="col">Marks</th></tr></thead><tbody>${pp.qs.map(q => `<tr><td>${q.n}</td><td>${q.slug ? `<a href="../../sec-1-e-maths/${q.slug}/">${esc(q.topic)}</a>` : esc(q.topic)}</td><td>${q.marks}</td></tr>`).join("")}<tr><th scope="row" colspan="2">Total</th><td><b>${pp.qs.reduce((a, q) => a + q.marks, 0)}</b></td></tr></tbody></table></div>`;
    const sample = (s, i) => `<article class="pp-q"><h3>Question ${i + 1}: ${esc(s.topic)} <small>(${s.paper}, Q${s.n})</small></h3>
      ${s.text ? `<p>${s.text}</p>` : ""}${s.fig ? `<div class="pp-fig">${s.fig}</div>` : ""}
      ${s.parts.map(pt => `<div class="pp-pt">${pt.label ? `<b>${pt.label}</b> ` : ""}${pt.text}${pt.text || pt.label ? ` <span class="pp-mk">[${pt.marks}]</span>` : ` <span class="pp-mk">[${pt.marks}]</span>`}</div>`).join("")}
      <details class="pp-sol"><summary>Show worked solution</summary>${s.parts.map(pt => `<p>${pt.label ? `<b>${pt.label}</b> ` : ""}<b>Answer:</b> ${pt.ans}${pt.work ? `<br><span class="pp-w">${pt.work}</span>` : ""}</p>`).join("")}</details></article>`;
    const ans = `The free ${p.name} practice paper by Tutor Trust SG has Paper 1 (${D.papers[0].qs.length} questions) and Paper 2 (${D.papers[1].qs.length} questions), 50 marks each, 1 hour 15 minutes each, with calculators allowed. It follows the MOE Secondary 1 Mathematics syllabus at ${p.g} level (${p.was}) and the format of recent school end-of-year exams, and comes with a separate answer key showing working and the mark scheme.`;
    const faqs = [...LEVEL_FAQ[p.g], ["Where can I download a free Sec 1 " + p.g + " Maths exam paper with answers?", `On this page. The ${p.name} practice paper (Paper 1 and 2) and its answer key are free PDFs from Tutor Trust SG, with no sign-up. All questions are original and written in the school exam format.`]];
    const lmain = `<style>
.pp-hero{display:grid;grid-template-columns:1fr 170px;gap:28px;align-items:center}.pp-hero img{width:100%;height:auto;border-radius:6px;box-shadow:0 10px 30px rgba(0,0,0,.25)}
.pp-btns{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0 0}
.pp-qt{overflow-x:auto;margin:0 0 22px}.pp-qt td:first-child,.pp-qt td:last-child{text-align:center;width:60px}
.pp-cols{display:grid;grid-template-columns:1fr 1fr;gap:22px}
.pp-q{background:#fff;border:1px solid var(--line);border-left:5px solid ${p.color};border-radius:var(--radius-sm);padding:18px 22px;margin:0 0 18px}
.pp-q h3{margin:0 0 8px;font-size:1.1rem}.pp-q h3 small{color:var(--muted);font-weight:600}
.pp-pt{margin:6px 0}.pp-mk{color:var(--muted);font-weight:700;white-space:nowrap}
.pp-fig{text-align:center;margin:10px 0}.pp-fig svg{max-width:100%;height:auto}
.pp-sol{margin-top:12px;background:var(--bg);border-radius:10px;padding:10px 14px}.pp-sol summary{cursor:pointer;font-weight:700;color:${p.color}}.pp-w{color:var(--muted)}
.pp-q i{font-family:Georgia,serif}.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;margin:0 .15em;line-height:1.15;font-size:.92em}.fr>span:first-child{border-bottom:1px solid currentColor;padding:0 .2em}.ov{border-top:1px solid currentColor}
table.vt,table.plans{border-collapse:collapse;margin:8px 0}table.vt td,table.plans td,table.plans th{border:1px solid var(--line);padding:4px 10px;text-align:left}
.pp-other{display:flex;flex-wrap:wrap;gap:10px}
@media(max-width:760px){.pp-hero{grid-template-columns:1fr}.pp-hero img{max-width:150px}.pp-cols{grid-template-columns:1fr}}
</style>
  <section class="page-hero"><div class="wrap pp-hero"><div>
    ${crumbs(3, [["Resources", "resources/"], ["Sec 1 Maths Practice Papers", "resources/sec-1-maths-practice-papers/"], [p.g]])}
    <h1>Free Sec 1 ${p.g} Maths Practice Paper with Answers (Paper 1 &amp; 2)</h1>
    <p>An end-of-year style exam paper for Secondary 1 Mathematics at ${p.g} (${esc(p.was)}). Print it, time it, then mark it with the answer key.</p>
    <div class="pp-btns"><a class="btn btn-gold" href="../../../${p.pdf}" download data-cta="paper-${p.l}-lp">Download Paper 1 and 2 (PDF, ${size(p.pdf)})</a><a class="btn btn-outline" style="background:#fff" href="../../../${p.key}" download data-cta="paper-${p.l}-key-lp">Answer key (PDF, ${size(p.key)})</a></div>
  </div><img src="../../../${p.cover}" width="420" height="594" alt="Cover of the Tutor Trust SG ${esc(p.name)} practice paper"></div></section>
  <section class="section"><div class="wrap narrow">
    <div class="answer-box"><h2>About this ${esc(p.name)} paper</h2><p>${esc(ans)}</p></div>
    <div class="section-head" style="margin-top:34px"><span class="eyebrow">Question by question</span><h2 id="topics">What each question tests</h2>
      <p class="lead">Use this to see which ${p.g} topics are covered before your child starts. Each topic links to our free Sec 1 Maths notes.</p></div>
    ${qtable(D.papers[0])}${qtable(D.papers[1])}
  </div></section>
  <section class="section white"><div class="wrap narrow">
    <div class="section-head"><span class="eyebrow">Try it now</span><h2 id="sample-questions">3 questions from the paper, with worked solutions</h2>
      <p class="lead">Try each question on paper first, then open the solution. The full paper has ${D.papers[0].qs.length + D.papers[1].qs.length} questions.</p></div>
    ${D.samples.map(sample).join("\n")}
  </div></section>
  <section class="section"><div class="wrap narrow" id="faq">
    <div class="section-head"><span class="eyebrow">FAQ</span><h2>Sec 1 ${p.g} Maths exam: common questions</h2></div>
    <div class="faq-list">${faqs.map(([q, a]) => `<details class="faq-d"><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("\n")}</div>
    <h3 style="margin-top:30px">Other levels</h3>
    <div class="pp-other">${others.map(o => `<a class="btn btn-outline" href="../${o.l}/">Sec 1 ${o.g} Maths paper</a>`).join("")}<a class="btn btn-outline" href="../">All Sec 1 Maths papers</a><a class="btn btn-outline" href="../../sec-1-e-maths/">Sec 1 Maths notes</a></div>
  </div></section>
  <section class="section"><div class="wrap">
    <div class="callout"><div><h3>Stuck on a question, or scored under 30?</h3><p>We match Sec 1 students with vetted ${p.g} Maths tutors at home or online, usually within 24 hours. Free for parents, with $0 agency fees.</p></div>
      <div class="btn-row"><a class="btn btn-wa" href="${waLink(`Hi Tutor Trust SG, I tried your Sec 1 ${p.g} Maths practice paper. I'd like a Maths tutor.\nScore: `)}" target="_blank" rel="noopener" data-cta="paper-${p.l}-wa">${WA_ICON}<span>WhatsApp us</span></a><a class="btn btn-outline" href="../../../contact/" data-cta="paper-${p.l}-form">Request a Tutor</a></div></div>
  </div></section>`;
    writeOut(`resources/sec-1-maths-practice-papers/${p.l}/index.html`, page({ depth: 3, nav: "resources", url: lu, ogType: "article", ogImage: BASE + "/" + p.cover,
      title: `Free Sec 1 ${p.g} Maths Practice Paper with Answers (Paper 1 & 2)`,
      desc: `Free Sec 1 ${p.g} Maths exam practice paper with answers: Paper 1 and 2 (50 marks each) in the school EOY format, topics for every question and worked solutions.`,
      lds: [crumbLD([["Resources", "/resources/"], ["Sec 1 Maths Practice Papers", url], [p.g, lu]]),
        { "@context": "https://schema.org", "@type": "LearningResource", "@id": BASE + lu + "#paper", name: `${p.name} Practice Paper (Paper 1 and 2) with Answers`, url: BASE + lu, description: ans, image: BASE + "/" + p.cover,
          learningResourceType: "Practice exam", educationalLevel: `Secondary 1 (${p.g})`, about: "Mathematics", inLanguage: "en-SG", isAccessibleForFree: true, timeRequired: "PT2H30M",
          teaches: [...new Set([...D.papers[0].qs, ...D.papers[1].qs].map(q => q.topic))], provider: ORG, author: ORG, publisher: ORG, dateModified: "2026-12-19",
          educationalAlignment: { "@type": "AlignmentObject", alignmentType: "educationalSubject", targetName: `MOE Secondary 1 Mathematics (${p.g})` },
          hasPart: [doc(p, "Practice Paper 1 and 2", p.pdf), doc(p, "Answer Key", p.key)] },
        { "@context": "https://schema.org", "@type": "Quiz", name: `${p.name}: 3 sample questions with worked solutions`, url: BASE + lu + "#sample-questions", educationalLevel: `Secondary 1 (${p.g})`, about: "Mathematics", isPartOf: { "@id": BASE + lu + "#paper" },
          hasPart: D.samples.map(s => ({ "@type": "Question", name: plain(`${s.text} ${s.parts.map(pt => `${pt.label} ${pt.text}`).join(" ")}`), eduQuestionType: "Open ended",
            acceptedAnswer: { "@type": "Answer", text: plain(s.parts.map(pt => `${pt.label} ${pt.ans}${pt.work ? ". " + pt.work : ""}`).join(" ")) } })) },
        { "@context": "https://schema.org", "@type": "FAQPage", url: BASE + lu, mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }],
      main: lmain }), ["tools/build-papers.js", "content/papers/sec-1-maths.json", p.pdf, p.key]);
  }

  return { url, llms: `## Free Sec 1 Maths practice papers (with answers)
- [Sec 1 Maths exam practice papers for G1, G2 and G3](${BASE}${url}): free printable Paper 1 and Paper 2 for each level (50 marks each, 1 h 15 min, calculators allowed) in the school end-of-year format, with separate answer keys and mark schemes. Original questions following the MOE Secondary 1 Mathematics syllabus.
${PAPERS.map(p => `- [${p.name} practice paper](${BASE}${url}${p.l}/): every question's topic and 3 worked solutions · [paper PDF](${BASE}/${p.pdf}) · [answer key PDF](${BASE}/${p.key})`).join("\n")}
` };
};
