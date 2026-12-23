/* Tutu Practice: free adaptive online practice for P3 to P6 (part of Learn with Tutu, /learn/).
   /learn/practice/                 hub (12 level/subject pages)
   /learn/practice/<p3..p6>-<maths|science|english>/   practice page (questions run in the browser)
   /learn/practice/report/          parent progress report (noindex, kept out of the sitemap)
   Engine: content/learn/practice.js. Question bank: content/learn/practice-bank.json (tools/papers/export_practice.py). */
module.exports = ({ ROOT, OUT, BASE, esc, up, page, writeOut, crumbs, crumbLD, ORG, GA4_TAG }) => {
  const fs = require("fs"), path = require("path");
  const ENG = fs.readFileSync(path.join(ROOT, "content/learn/practice.js"), "utf8");
  const BANK = JSON.parse(fs.readFileSync(path.join(ROOT, "content/learn/practice-bank.json"), "utf8"));
  fs.mkdirSync(path.join(OUT, "learn/practice"), { recursive: true });
  fs.writeFileSync(path.join(OUT, "learn/practice/practice.js"), ENG);
  const SRC = ["content/learn/practice.js", "content/learn/practice-bank.json", "tools/build-practice.js"];
  const LV = { p3: "P3", p4: "P4", p5: "P5", p6: "P6 (PSLE)" }, LVL = { p3: "Primary 3", p4: "Primary 4", p5: "Primary 5", p6: "Primary 6" };
  const SUB = { maths: "Maths", science: "Science", english: "English" };
  const MTOP = {
    p3: ["Addition and subtraction", "Multiplication", "Division", "Fractions", "Money", "Time", "Length, mass and volume", "Area and perimeter"],
    p4: ["Factors and multiples", "Multiplication and division", "Fraction of a set", "Mixed numbers and improper fractions", "Decimals", "Rounding", "Area and perimeter", "Angles and turns"],
    p5: ["Order of operations", "Fractions: multiply and divide", "Decimals", "Percentage", "Ratio", "Rate", "Area of triangle", "Volume", "Average"],
    p6: ["Algebra", "Percentage change", "Circles", "Speed", "Fractions: remainder problems", "Ratio", "Percentage", "Volume"] };
  const topicsOf = (lv, sub) => sub === "maths" ? MTOP[lv].concat(["Exam-style MCQ"]) : [...new Set(BANK[lv][sub].map(q => q.topic.split(":")[0].trim()))];
  const PAPERS = { p3: "resources/primary-practice-papers/p3-", p4: "resources/primary-practice-papers/p4-", p5: "resources/primary-practice-papers/p5-", p6: "resources/psle-practice-papers/" };
  const paperUrl = (lv, sub) => lv === "p6" ? `resources/psle-practice-papers/${sub}/` : `${PAPERS[lv]}${sub}/`;
  const CSS = `<style>
.tp-hero{background:linear-gradient(#4cc3ff,#a8e4ff);padding:26px 0 30px}.tp-hero h1{margin:6px 0 6px;color:#1d2b53}.tp-hero .lead{max-width:760px;color:#1d2b53}
#ttp{max-width:820px;margin:0 auto}
.ttp-pick h2{margin:0 0 12px}.ttp-topics{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px}
.ttp-topic{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;padding:14px 16px;border:2px solid #dbe5f7;border-radius:14px;background:#fff;cursor:pointer;font:inherit}
.ttp-topic:hover{border-color:#1f3c88}.ttp-topic b{color:#1d2b53}.ttp-topic small{color:#6b7591}
.ttp-card{background:#fff;border:1px solid #e3e8f2;border-radius:18px;padding:22px;box-shadow:0 8px 24px rgba(17,34,85,.07);margin-bottom:16px}
.ttp-top{display:flex;justify-content:space-between;gap:10px;font-size:.86rem;color:#6b7591;font-weight:600}
.ttp-bar{height:6px;background:#eef3fc;border-radius:9px;margin:8px 0 16px;overflow:hidden}.ttp-bar i{display:block;height:100%;background:#1f3c88}
.ttp-q{font-size:1.12rem;line-height:1.55;color:#1d2b53;margin-bottom:14px}.ttp-q table{font-size:.95rem}
.ttp-ctx{background:#f6f8fd;border-radius:10px;padding:10px 14px;margin-top:10px}
.ttp-fig svg{max-width:100%;height:auto}.ttp-fig{margin:10px 0}
.ttp-in{width:100%;max-width:420px;font:inherit;font-size:1.1rem;padding:12px 14px;border:2px solid #c9d7f0;border-radius:12px}
.ttp-hint{font-size:.82rem;color:#6b7591;margin:6px 0 0}
.ttp-opts{display:grid;gap:8px}.ttp-opt{display:flex;gap:10px;align-items:center;text-align:left;font:inherit;padding:11px 14px;border:2px solid #dbe5f7;border-radius:12px;background:#fff;cursor:pointer}
.ttp-opt span{flex:none;width:26px;height:26px;border-radius:50%;background:#eef3fc;display:grid;place-items:center;font-weight:700;color:#1f3c88}
.ttp-opt:disabled{color:#1d2b53;opacity:1;cursor:default}.ttp-opt.sel{border-color:#1f3c88;background:#f2f6ff}.ttp-opt.ok{border-color:#16a34a;background:#ecfdf3}.ttp-opt.bad{border-color:#dc2626;background:#fef2f2}
.ttp-act{margin-top:16px;display:flex;gap:10px;flex-wrap:wrap}
.ttp-act button,.ttp-self,.ttp-print,.ttp-clear{font:inherit;font-weight:700;padding:11px 20px;border-radius:999px;border:0;cursor:pointer}
.ttp-go,.ttp-again,.ttp-self[data-ok="1"],.ttp-print{background:#f2b705;color:#1d2b53}.ttp-skip,.ttp-back,.ttp-self[data-ok="0"],.ttp-clear{background:#eef3fc;color:#1f3c88}
.ttp-fb{margin-top:14px;padding:12px 14px;border-radius:12px;background:#f6f8fd;line-height:1.55}.ttp-fb.ok{background:#ecfdf3;color:#14532d}.ttp-fb.bad{background:#fef2f2;color:#7f1d1d}
.ttp-sol{margin-top:6px;color:#1d2b53}
.ttp-end{text-align:center}.ttp-end .ttp-act{justify-content:center}.ttp-stars{font-size:2.4rem;color:#f2b705;letter-spacing:4px}.ttp-stars span{color:#dbe5f7}
.ttp-note{font-size:.9rem;color:#4a5578;margin-top:14px}
.ttp-rep{width:100%;border-collapse:collapse;font-size:.95rem}.ttp-rep td,.ttp-rep th{padding:8px 10px;border-bottom:1px solid #eef1f7;text-align:left}
.ttp-pbar{display:inline-block;width:90px;height:8px;background:#eef1f7;border-radius:9px;vertical-align:middle;overflow:hidden}.ttp-pbar i{display:block;height:100%}
.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;margin:0 .15em;line-height:1.15;font-size:.92em}.fr>span:first-child{border-bottom:1.5px solid currentColor;padding:0 .2em}
.tp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}.tp-lv{border:1px solid #e3e8f2;border-radius:16px;padding:16px 18px;background:#fff}
.tp-lv h3{margin:0 0 8px;color:#1d2b53}.tp-lv a{display:inline-block;margin:4px 6px 4px 0;padding:7px 14px;border-radius:999px;background:#eef3fc;color:#1f3c88;font-weight:700;text-decoration:none}
.tp-lv a:hover{background:#1f3c88;color:#fff}
@media print{header.site,.topbar,footer,.tp-hero,.ttp-note,.wa-float{display:none!important}}
</style>`;
  const bankFor = (lv, sub) => JSON.stringify(BANK[lv][sub]).replace(/</g, "\\u003c");
  const FAQ = (lv, sub) => [
    [`Is this ${LV[lv]} ${SUB[sub]} practice free?`, "Yes. It is free, with no sign-up and no subscription. Progress is saved on your device."],
    [`What does it cover?`, sub === "maths" ? `${topicsOf(lv, sub).length - 1} ${LVL[lv]} Maths topics with questions generated fresh each time, so the practice never runs out, plus exam-style multiple-choice questions. Questions get harder as your child gets them right.` : `${LVL[lv]} ${SUB[sub]} topics from the MOE syllabus, with an explanation for every answer.`],
    ["How do I see my child's progress?", "Open the parent progress report. It shows each topic's score and which topics need more work, and you can print it."],
    ["Does it follow the MOE syllabus?", `Yes. The topics follow the MOE ${LVL[lv]} ${SUB[sub]} syllabus, and the questions are written by Tutor Trust SG.`]];
  const pages = [];
  for (const lv of Object.keys(LV)) for (const sub of Object.keys(SUB)) {
    const url = `/learn/practice/${lv}-${sub}/`, name = `${LV[lv]} ${SUB[sub]}`, tops = topicsOf(lv, sub), faq = FAQ(lv, sub);
    pages.push({ lv, sub, url, name });
    const lead = sub === "maths" ? `Free online ${LVL[lv]} Maths practice that adapts to your child: pick a topic, answer 10 questions, and get instant marking with worked solutions.`
      : `Free online ${LVL[lv]} ${SUB[sub]} practice: pick a topic, answer the questions, and get instant marking with an explanation for every answer.`;
    const main = `${CSS}
<div class="tp-hero"><div class="wrap">
  ${crumbs(3, [["Learn", "learn/"], ["Practice", "learn/practice/"], [name, ""]])}
  <h1>Free ${esc(name)} Practice Online</h1>
  <p class="lead">${esc(lead)} No sign-up.</p>
</div></div>
<div class="section white"><div class="wrap">
  <div id="ttp" data-level="${lv}" data-subject="${sub}" data-report="../report/" data-tutor="${up(3)}get-a-tutor/"><p>Loading practice…</p><noscript>Please turn on JavaScript to practise.</noscript></div>
</div></div>
<div class="section"><div class="wrap" style="max-width:860px">
  <h2>About this ${esc(name)} practice</h2>
  <p>Tutu Practice is part of <a href="${up(3)}learn/">Learn with Tutu</a>, free learning from Tutor Trust SG. ${sub === "maths" ? "Every Maths question is generated fresh, so your child never runs out of practice. Each topic has three levels: three right answers in a row moves up a level, and two wrong answers moves down." : "Every question comes with the answer and an explanation."}</p>
  <p><b>Topics:</b> ${tops.map(esc).join(", ")}.</p>
  <h2 style="margin-top:28px">Questions parents ask</h2>
  <div class="faq-list">${faq.map(([q, a]) => `<details class="faq-d"><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("")}</div>
  <p style="margin-top:20px">Want a full paper? <a href="${up(3)}${paperUrl(lv, sub)}">Free ${esc(name)} exam paper with answers →</a><br>Need 1-to-1 help? <a href="${up(3)}get-a-tutor/">Get free home tutor profiles in 24 hours →</a></p>
</div></div>
<script>window.TTP_BANK=${bankFor(lv, sub)};</script><script src="../practice.js" defer></script>`;
    writeOut(url.slice(1) + "index.html", page({ depth: 3, nav: "resources", url,
      title: `Free ${name} Practice Online with Answers | Learn with Tutu`,
      desc: `Free ${LVL[lv]} ${SUB[sub]} practice online for Singapore pupils: ${tops.slice(0, 4).join(", ").toLowerCase()} and more. Instant marking, worked answers, no sign-up.`,
      lds: [crumbLD([["Learn", "/learn/"], ["Practice", "/learn/practice/"], [name, url]]),
        { "@context": "https://schema.org", "@type": "LearningResource", "@id": BASE + url + "#practice", name: `${name} practice with Tutu`, url: BASE + url, description: lead, learningResourceType: ["Quiz", "Practice problems"], educationalLevel: LVL[lv], teaches: tops.join(", "), inLanguage: "en-SG", isAccessibleForFree: true, provider: ORG, audience: { "@type": "EducationalAudience", educationalRole: "student" } },
        { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }],
      main }), SRC);
  }
  /* hub */
  const HFAQ = [["Is Tutu Practice free?", "Yes. All 12 practice pages (P3 to P6 Maths, Science and English) are free, with no sign-up."],
    ["How is it different from an assessment book?", "Answers are marked instantly with a worked solution, Maths questions never run out, and the difficulty adjusts to your child. A parent report shows strong and weak topics."],
    ["Can I track more than one child?", "Progress is saved per device. For now, use a different browser or device for each child."]];
  const hmain = `${CSS}
<div class="tp-hero"><div class="wrap">
  ${crumbs(2, [["Learn", "learn/"], ["Practice", ""]])}
  <h1>Free P3 to P6 Practice Online: Maths, Science and English</h1>
  <p class="lead">Adaptive practice for Singapore primary pupils with instant marking, worked solutions and a parent progress report. Free, no sign-up.</p>
</div></div>
<div class="section white"><div class="wrap">
  <div class="tp-grid">${Object.keys(LV).map(lv => `<div class="tp-lv"><h3>${LV[lv]}</h3>${Object.keys(SUB).map(sub => `<a href="${lv}-${sub}/">${SUB[sub]}</a>`).join("")}</div>`).join("")}</div>
  <p style="margin-top:18px"><a href="report/">Parent progress report →</a> · <a href="../">P1 games with Tutu →</a></p>
</div></div>
<div class="section"><div class="wrap" style="max-width:860px">
  <h2>How Tutu Practice works</h2>
  <ol style="line-height:1.7"><li>Pick your child's level and subject, then a topic (or Mixed).</li><li>Answer 10 questions. Each answer is marked instantly with a worked solution.</li><li>Maths adjusts to your child: it gets harder after three right answers in a row and easier after two wrong ones.</li><li>Check the parent progress report to see which topics need more work.</li></ol>
  <h2 style="margin-top:28px">Questions parents ask</h2>
  <div class="faq-list">${HFAQ.map(([q, a]) => `<details class="faq-d"><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("")}</div>
</div></div>`;
  writeOut("learn/practice/index.html", page({ depth: 2, nav: "resources", url: "/learn/practice/",
    title: "Free P3 to P6 Practice Online: Maths, Science, English | Learn with Tutu",
    desc: "Free adaptive online practice for Singapore P3 to P6 pupils in Maths, Science and English. Instant marking, worked solutions and a parent progress report. No sign-up.",
    lds: [crumbLD([["Learn", "/learn/"], ["Practice", "/learn/practice/"]]),
      { "@context": "https://schema.org", "@type": "CollectionPage", url: BASE + "/learn/practice/", name: "Tutu Practice: free P3 to P6 practice online", publisher: ORG, isAccessibleForFree: true,
        mainEntity: { "@type": "ItemList", itemListElement: pages.map((p, k) => ({ "@type": "ListItem", position: k + 1, url: BASE + p.url, name: p.name + " practice" })) } },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: HFAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }],
    main: hmain }), SRC);
  /* parent report: noindex and not in the sitemap (written directly, not through writeOut) */
  const rmain = `${CSS}
<div class="tp-hero"><div class="wrap">
  ${crumbs(3, [["Learn", "learn/"], ["Practice", "learn/practice/"], ["Parent report", ""]])}
  <h1>Parent Progress Report</h1>
  <p class="lead">Your child's scores by topic on this device, from the weakest topic to the strongest.</p>
</div></div>
<div class="section white"><div class="wrap"><div id="ttp" data-mode="report" data-hub="../"><p>Loading…</p></div></div></div>
<script src="../practice.js" defer></script>`;
  fs.mkdirSync(path.join(OUT, "learn/practice/report"), { recursive: true });
  fs.writeFileSync(path.join(OUT, "learn/practice/report/index.html"), page({ depth: 3, nav: "resources", url: "/learn/practice/report/", noindex: true,
    title: "Parent Progress Report | Learn with Tutu", desc: "See your child's practice scores by topic.", main: rmain }));
  return pages;
};
