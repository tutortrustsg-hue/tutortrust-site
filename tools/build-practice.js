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
#ttp{max-width:880px;margin:0 auto;--n:#1f3c88;--nd:#142a66;--g:#f2b705;--gs:#fff6d6;--s:#eaf0fb;--l:#e3e8f2;--ink:#121a33;--mu:#5a6479}
#ttp button{font:inherit}
.ttp-dash{display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;padding:12px 16px;border:1px solid var(--l);border-radius:12px;background:#fff;margin-bottom:14px}
.ttp-who{display:flex;align-items:center;gap:8px;font-weight:600;color:var(--mu);margin-right:auto}
.ttp-who select{font:inherit;font-weight:700;color:var(--ink);padding:6px 10px;border:1px solid var(--l);border-radius:8px;background:#fff;width:auto}
.ttp-stat{display:inline-flex;align-items:center;gap:6px;color:var(--mu);font-size:.92rem}.ttp-stat svg{width:20px;height:20px}.ttp-stat b{color:var(--ink)}
.ttp-daily{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:16px 18px;border-radius:12px;background:linear-gradient(160deg,var(--n),var(--nd));color:#fff;margin-bottom:22px}
.ttp-daily b{display:block;font-size:1.05rem}.ttp-daily span{color:#c9d6f2;font-size:.92rem}.ttp-daily.done{background:var(--s);color:var(--ink)}.ttp-daily.done span{color:var(--mu)}
.ttp-dgo{flex:none;background:var(--g);color:var(--ink);border:0;border-radius:8px;padding:10px 22px;font-weight:700;cursor:pointer}
.ttp-h{font-size:1.1rem;margin:0 0 10px;color:var(--ink)}
.ttp-topics{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;margin-bottom:22px}
.ttp-topic{display:flex;flex-direction:column;align-items:stretch;gap:5px;text-align:left;padding:13px 15px;border:1px solid var(--l);border-radius:12px;background:#fff;cursor:pointer;transition:border-color .15s,box-shadow .15s}
.ttp-topic:hover{border-color:var(--n);box-shadow:0 4px 14px rgba(20,42,102,.08)}.ttp-topic b{color:var(--ink);font-size:.98rem}.ttp-topic small{color:var(--mu);font-size:.84rem}
.ttp-topic.rec{border-left:4px solid var(--g)}
.ttp-m{display:block;height:5px;border-radius:9px;background:var(--s);overflow:hidden}.ttp-m i{display:block;height:100%}
.ttp-card{background:#fff;border:1px solid var(--l);border-radius:14px;padding:22px 24px;box-shadow:0 6px 20px rgba(20,42,102,.06);margin-bottom:16px}
.ttp-top{display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:.86rem;color:var(--mu);font-weight:600}
.ttp-c{display:inline-flex;align-items:center;gap:4px;color:var(--ink)}.ttp-c svg{width:16px;height:16px}
.ttp-bar{height:5px;background:var(--s);border-radius:9px;margin:10px 0 18px;overflow:hidden}.ttp-bar i{display:block;height:100%;background:var(--n);transition:width .3s}
.ttp-q{font-size:1.12rem;line-height:1.6;color:var(--ink);margin-bottom:14px}.ttp-q table{font-size:.95rem}
.ttp-ctx{background:#f6f8fc;border-left:3px solid var(--n);border-radius:6px;padding:10px 14px;margin-top:10px}
.ttp-fig svg{max-width:100%;height:auto}.ttp-fig{margin:10px 0}
.ttp-in{width:100%;max-width:420px;font:inherit;font-size:1.1rem;padding:11px 14px;border:1px solid #c9d4ea;border-radius:10px;background:#fff}.ttp-in:focus{outline:2px solid var(--n);outline-offset:1px}
.ttp-hint{font-size:.82rem;color:var(--mu);margin:6px 0 0}
.ttp-hbtn{margin-top:10px;background:none;border:0;color:var(--n);font-weight:600;text-decoration:underline;cursor:pointer;padding:0}
.ttp-htxt{margin-top:8px;padding:9px 12px;border-radius:8px;background:var(--gs);color:#5c4300;font-size:.95rem}
.ttp-opts{display:grid;gap:8px}.ttp-opt{display:flex;gap:12px;align-items:center;text-align:left;padding:11px 14px;border:1px solid #c9d4ea;border-radius:10px;background:#fff;cursor:pointer;color:var(--ink)}
.ttp-opt span{flex:none;width:26px;height:26px;border-radius:6px;background:var(--s);display:grid;place-items:center;font-weight:700;color:var(--n)}
.ttp-opt:hover{border-color:var(--n)}.ttp-opt:disabled{color:var(--ink);opacity:1;cursor:default}
.ttp-opt.sel{border-color:var(--n);background:#f3f6fd;box-shadow:inset 0 0 0 1px var(--n)}.ttp-opt.ok{border-color:#16a34a;background:#effaf3}.ttp-opt.bad{border-color:#dc2626;background:#fdf2f2}
.ttp-act{margin-top:18px;display:flex;gap:10px;flex-wrap:wrap}
.ttp-act button,.ttp-self,.ttp-print,.ttp-clear{font-weight:700;padding:11px 22px;border-radius:8px;border:0;cursor:pointer}
.ttp-go,.ttp-again,.ttp-self[data-ok="1"],.ttp-print{background:var(--n);color:#fff}.ttp-go:hover,.ttp-again:hover{background:var(--nd)}
.ttp-skip,.ttp-back,.ttp-self[data-ok="0"],.ttp-clear{background:var(--s);color:var(--n)}
.ttp-fb{margin-top:16px;padding:12px 14px;border-radius:10px;background:#f6f8fc;line-height:1.6}.ttp-fb.ok{background:#effaf3;color:#14532d;border-left:3px solid #16a34a}.ttp-fb.bad{background:#fdf2f2;color:#7f1d1d;border-left:3px solid #dc2626}
.ttp-plus{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:99px;background:var(--gs);color:#6b4e00;font-size:.85rem;font-weight:700}
.ttp-sol{margin-top:6px;color:var(--ink)}
.ttp-end{text-align:center}.ttp-end h2{margin:6px 0}.ttp-end .ttp-act{justify-content:center}
.ttp-stars{display:flex;justify-content:center;gap:6px}.ttp-stars svg{width:40px;height:40px;fill:#dfe6f3}.ttp-stars svg.on{fill:var(--g)}
.ttp-earn{display:inline-flex;align-items:center;gap:6px;font-weight:700;color:var(--ink)}.ttp-earn svg{width:20px;height:20px}
.ttp-newb{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:10px 0}
.ttp-newb span,.ttp-badges span{display:inline-flex;flex-direction:column;align-items:center;gap:2px;padding:10px 12px;border:1px solid var(--l);border-radius:10px;background:#fff;min-width:120px;text-align:center}
.ttp-newb svg,.ttp-badges svg{width:30px;height:30px}.ttp-newb b,.ttp-badges b{font-size:.88rem;color:var(--ink)}.ttp-newb small,.ttp-badges small{font-size:.74rem;color:var(--mu)}
.ttp-badges{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;margin-top:10px}.ttp-badges span:not(.got){opacity:.45;filter:grayscale(1)}
.ttp-note{font-size:.9rem;color:var(--mu);margin-top:14px}.ttp-sum{color:var(--mu)}
.ttp-rep{width:100%;border-collapse:collapse;font-size:.95rem}.ttp-rep td,.ttp-rep th{padding:8px 10px;border-bottom:1px solid #eef1f7;text-align:left}
.ttp-pbar{display:inline-block;width:90px;height:7px;background:#eef1f7;border-radius:9px;vertical-align:middle;overflow:hidden}.ttp-pbar i{display:block;height:100%}
.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;margin:0 .15em;line-height:1.15;font-size:.92em}.fr>span:first-child{border-bottom:1.5px solid currentColor;padding:0 .2em}
.tp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}.tp-lv{border:1px solid #e3e8f2;border-radius:12px;padding:16px 18px;background:#fff}
.tp-lv h3{margin:0 0 8px;color:#121a33}.tp-lv a{display:inline-block;margin:4px 6px 4px 0;padding:7px 14px;border-radius:8px;background:#eaf0fb;color:#1f3c88;font-weight:700;text-decoration:none}
.tp-lv a:hover{background:#1f3c88;color:#fff}
@media(max-width:640px){.ttp-card{padding:18px 16px}.ttp-who{width:100%}.ttp-daily{flex-wrap:wrap}}
@media print{header.site,.topbar,footer,.page-hero,.ttp-note,.wa-float,.ttp-dash{display:none!important}}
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
<section class="page-hero slim"><div class="wrap">
  ${crumbs(3, [["Learn", "learn/"], ["Practice", "learn/practice/"], [name, ""]])}
  <h1>Free ${esc(name)} Practice Online</h1>
  <p>${esc(lead)} No sign-up.</p>
</div></section>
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
    ["How is it different from an assessment book?", "Answers are marked instantly with a worked solution, Maths questions never run out, and the difficulty adjusts to your child. Coins, badges and a daily challenge keep children coming back, and a parent report shows strong and weak topics."],
    ["Can I track more than one child?", "Yes. Add each child by first name or nickname, and each gets their own coins, badges and progress report. Progress is saved on the device you use."]];
  const hmain = `${CSS}
<section class="page-hero slim"><div class="wrap">
  ${crumbs(2, [["Learn", "learn/"], ["Practice", ""]])}
  <h1>Free P3 to P6 Practice Online: Maths, Science and English</h1>
  <p>Adaptive practice for Singapore primary pupils with instant marking, worked solutions, coins, badges, a daily challenge and a parent progress report. Free, no sign-up.</p>
</div></section>
<div class="section white"><div class="wrap">
  <div class="tp-grid">${Object.keys(LV).map(lv => `<div class="tp-lv"><h3>${LV[lv]}</h3>${Object.keys(SUB).map(sub => `<a href="${lv}-${sub}/">${SUB[sub]}</a>`).join("")}</div>`).join("")}</div>
  <p style="margin-top:18px"><a href="report/">Parent progress report →</a> · <a href="../">P1 games with Tutu →</a></p>
</div></div>
<div class="section"><div class="wrap" style="max-width:860px">
  <h2>How Tutu Practice works</h2>
  <ol style="line-height:1.7"><li>Pick your child\'s level and subject, then a topic. Topics that need work are recommended first.</li><li>Answer 10 questions. Each answer is marked instantly with a worked solution, and Maths has a hint button.</li><li>Maths adjusts to your child: it gets harder after three right answers in a row and easier after two wrong ones.</li><li>Earn coins for right answers, keep a daily streak with the 5-question daily challenge, and collect 11 badges.</li><li>Check the parent progress report to see mastery by topic.</li></ol>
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
<section class="page-hero slim"><div class="wrap">
  ${crumbs(3, [["Learn", "learn/"], ["Practice", "learn/practice/"], ["Parent report", ""]])}
  <h1>Parent Progress Report</h1>
  <p>Your child's mastery by topic on this device, from the weakest topic to the strongest.</p>
</div></section>
<div class="section white"><div class="wrap"><div id="ttp" data-mode="report" data-hub="../"><p>Loading…</p></div></div></div>
<script src="../practice.js" defer></script>`;
  fs.mkdirSync(path.join(OUT, "learn/practice/report"), { recursive: true });
  fs.writeFileSync(path.join(OUT, "learn/practice/report/index.html"), page({ depth: 3, nav: "resources", url: "/learn/practice/report/", noindex: true,
    title: "Parent Progress Report | Learn with Tutu", desc: "See your child's practice scores by topic.", main: rmain }));
  return pages;
};
