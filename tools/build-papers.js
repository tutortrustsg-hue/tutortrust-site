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
        <h2>${esc(p.name)} Practice Papers</h2>
        <p>${esc(p.who)} ${esc(p.style)}</p>
        <div class="pp-btns">
          <a class="btn btn-gold" href="../../${p.pdf}" download data-cta="paper-${p.l}">Download Paper 1 and 2 (PDF, ${size(p.pdf)})</a>
          <a class="btn btn-outline" href="../../${p.key}" download data-cta="paper-${p.l}-key">Answer key (PDF, ${size(p.key)})</a>
        </div>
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
.pp-topics summary{cursor:pointer;font-weight:700;color:var(--c);margin-top:6px}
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
          "@type": "LearningResource", name: `${p.name} Practice Papers (Paper 1 and Paper 2)`, url: `${BASE}${url}#${p.l}`, image: BASE + "/" + p.cover,
          learningResourceType: "Practice exam", educationalLevel: `Secondary 1 (${p.g})`, about: "Mathematics", inLanguage: "en-SG", isAccessibleForFree: true,
          teaches: p.topics.map(t => t.replace(/<[^>]+>/g, "")), timeRequired: "PT2H30M", provider: ORG, author: ORG,
          educationalAlignment: { "@type": "AlignmentObject", alignmentType: "educationalSubject", targetName: `MOE Secondary 1 Mathematics (${p.g})` },
          hasPart: [doc(p, "Practice Paper 1 and 2", p.pdf), doc(p, "Answer Key", p.key)] } })) } },
      { "@context": "https://schema.org", "@type": "FAQPage", url: BASE + url, mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }],
    main }), ["tools/build-papers.js", ...PAPERS.flatMap(p => [p.pdf, p.key])]);

  return { url, llms: `## Free Sec 1 Maths practice papers (with answers)
- [Sec 1 Maths exam practice papers for G1, G2 and G3](${BASE}${url}): free printable Paper 1 and Paper 2 for each level (50 marks each, 1 h 15 min, calculators allowed) in the school end-of-year format, with separate answer keys and mark schemes. Original questions following the MOE Secondary 1 Mathematics syllabus.
${PAPERS.map(p => `- [${p.name} practice paper (PDF)](${BASE}/${p.pdf}) · [answer key (PDF)](${BASE}/${p.key})`).join("\n")}
` };
};
