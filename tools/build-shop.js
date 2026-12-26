/* PSLE Power Pack shop: one sales page per series (/psle-maths-power-pack/, /psle-science-power-pack/,
   /psle-english-power-pack/), each with a free topic, its thank-you page (noindex, not in the sitemap), and the
   /power-packs/ hub. The catalogue and prices are in content/power-packs.json, shared with netlify/lib/packs.mjs.
   Payment and delivery run in netlify/functions/pack-*.mjs and the webhooks. */
module.exports = ({ ROOT, OUT, BASE, esc, page, writeOut, crumbs, crumbLD, waLink, WA_ICON, ORG }) => {
  const fs = require("fs"), path = require("path");
  const CAT = JSON.parse(fs.readFileSync(path.join(ROOT, "content/power-packs.json"), "utf8"));
  const C = CAT.price, euro = c => (c / 100).toFixed(2);
  const CSS = `<style>
.pp-hero,.fd-hero{background:linear-gradient(180deg,#eef3fc 0%,#f6f8fc 55%,#f6f8fc 100%);border-bottom:1px solid var(--line);padding:30px 0 40px}
.pp-hero .wrap{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:44px;align-items:center}
.pp-hero h1,.fd-hero h1{margin:10px 0 12px;font-size:clamp(30px,4.2vw,46px);line-height:1.1;color:var(--ink);letter-spacing:-.02em}
.pp-hero p.lead,.fd-hero .lead{font-size:1.08rem;color:var(--muted);max-width:60ch}
.fd-tag{display:inline-flex;align-items:center;gap:6px;background:#e8f5ee;color:#15803d;font-weight:700;font-size:.78rem;letter-spacing:.04em;padding:5px 10px;border-radius:999px}
.fd-tag:before{content:"";width:6px;height:6px;border-radius:50%;background:#15803d}
.fd-trust{display:flex;flex-wrap:wrap;gap:8px 22px;margin:18px 0 0;padding:0;list-style:none;color:var(--muted);font-size:.92rem}
.fd-trust li{display:flex;align-items:center;gap:7px}.fd-trust svg{flex:none;width:16px;height:16px;color:var(--blue)}
.pp-badges{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 20px;padding:0;list-style:none}
.pp-badges li{display:flex;align-items:center;gap:6px;background:#fff;border:1px solid var(--line);border-radius:999px;padding:6px 12px;font-weight:600;font-size:.88rem;color:var(--ink)}
.pp-badges li:before{content:"";width:14px;height:14px;background:no-repeat center/14px url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2315803d' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E")}
.fd-dl{display:inline-flex;align-items:center;justify-content:center;gap:10px;background:var(--gold);color:var(--ink);font-weight:700;font-size:.98rem;line-height:1.3;padding:14px 18px;border-radius:12px;text-decoration:none;text-align:center;box-shadow:0 1px 2px rgba(18,26,51,.12);transition:background .15s,box-shadow .15s,transform .15s}
.fd-dl:hover{background:#ffc61a;box-shadow:0 8px 20px rgba(242,183,5,.28);transform:translateY(-1px)}.fd-dl svg{width:18px;height:18px;flex:none}
.fd-sub{margin:10px 0 0;color:var(--muted);font-size:.92rem}
.pp-cta{display:flex;flex-wrap:wrap;gap:12px}
.pp-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:1px solid transparent;border-radius:12px;padding:13px 22px;font-weight:700;font-size:1rem;text-decoration:none;cursor:pointer;font-family:inherit;transition:background .15s,border-color .15s}
.pp-btn.buy{background:var(--gold);color:var(--ink)}.pp-btn.buy:hover{background:#ffc61a}
.pp-btn.free{background:#fff;color:var(--blue);border-color:var(--blue-line)}.pp-btn.free:hover{border-color:var(--blue)}
.pp-btn.buy:disabled{background:rgba(255,255,255,.14);color:#c9d3f0;cursor:not-allowed}
.fd-shot{position:relative;background:#fff;border:1px solid var(--line);border-radius:18px;padding:44px 16px 0;box-shadow:var(--shadow-lg);max-height:500px;overflow:hidden}
.fd-shot:after{content:"";position:absolute;left:0;right:0;bottom:0;height:70px;background:linear-gradient(rgba(255,255,255,0),#fff)}
.fd-shot img{width:100%;height:auto;border-radius:8px;display:block}
.fd-ribbon{position:absolute;top:12px;left:16px;display:inline-flex;align-items:center;gap:6px;font-size:.78rem;font-weight:700;color:var(--muted)}
.fd-ribbon:before{content:"";width:8px;height:8px;border-radius:50%;background:#e3e8f2;box-shadow:14px 0 0 #e3e8f2,28px 0 0 #e3e8f2;margin-right:36px}
.fd-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;margin-top:30px}
.fd-card{display:flex;flex-direction:column;gap:12px;background:#fff;border:1px solid var(--line);border-radius:18px;padding:20px;box-shadow:var(--shadow);transition:box-shadow .2s,transform .2s}
.fd-card:hover{box-shadow:var(--shadow-lg);transform:translateY(-2px)}
.fd-card .fd-top{display:flex;justify-content:space-between;align-items:center;gap:8px}
.fd-card .fd-subj{font-size:.78rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--blue)}
.fd-card h2{margin:0;font-size:1.2rem;color:var(--ink)}.fd-card small{color:var(--muted);font-size:.9rem;line-height:1.5}
.fd-card .fd-q{background:#f6f8fc;border:1px solid var(--line);border-radius:12px;padding:10px;max-height:230px;overflow:hidden;position:relative}
.fd-card .fd-q:after{content:"";position:absolute;left:0;right:0;bottom:0;height:56px;background:linear-gradient(rgba(246,248,252,0),#f6f8fc)}
.fd-card .fd-q img{display:block;width:100%;height:auto;border-radius:6px}
.fd-card .fd-dl{margin-top:auto;width:100%}
.fd-sample{display:grid;align-items:start;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.fd-sample figure{margin:0;background:#fff;border:1px solid var(--line);border-radius:16px;padding:12px;box-shadow:var(--shadow)}
.fd-sample img{width:100%;height:auto;border-radius:8px;display:block}.fd-sample figcaption{font-weight:600;color:var(--ink);margin:10px 4px 2px;font-size:.93rem}
.fd-more{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
.fd-more a{display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:16px;padding:20px;text-decoration:none;color:var(--ink);box-shadow:var(--shadow);transition:border-color .15s,box-shadow .15s}
.fd-more a:hover{border-color:var(--blue-line);box-shadow:var(--shadow-lg)}
.fd-more b{display:block;font-size:1.08rem}.fd-more span{display:block;color:var(--muted);margin:6px 0 14px;font-size:.93rem;flex:1}
.fd-more em{font-style:normal;font-weight:700;color:var(--blue);font-size:.93rem}.fd-more em:after{content:" →"}
.pp-shop{background:#fff;border:1px solid var(--line);border-radius:20px;box-shadow:var(--shadow);padding:22px;display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);gap:24px}
.pp-topic{display:grid;grid-template-columns:24px 56px minmax(0,1fr);gap:14px;align-items:center;padding:12px;border-radius:12px;cursor:pointer;border:1px solid transparent;transition:background .15s,border-color .15s}
.pp-topic:hover{background:#f8faff}.pp-topic.on{border-color:var(--blue);background:var(--blue-soft)}
.pp-topic input{width:20px;height:20px;accent-color:var(--blue)}.pp-topic img{width:56px;height:auto;border-radius:6px;border:1px solid var(--line)}
.pp-topic b{display:block;color:var(--ink)}.pp-topic small{color:var(--muted)}
.pp-free{display:grid;grid-template-columns:24px 56px minmax(0,1fr);gap:14px;align-items:center;padding:12px;border-radius:12px;background:#f0f9f4;border:1px solid #cde9d8;margin-bottom:6px}
.pp-free>span:first-child{color:#15803d;font-weight:800;text-align:center}.pp-free img{width:56px;border-radius:6px}
.pp-free a{font-weight:700;color:#15803d}.pp-free b,.pp-free small{display:block}.pp-free small{color:var(--muted)}
.pp-sum{position:sticky;top:90px;align-self:start;background:var(--blue-deep);color:#fff;border-radius:16px;padding:22px}
.pp-sum .amt{font-size:2.3rem;font-weight:800;margin:4px 0;letter-spacing:-.02em}.pp-sum small{color:#c9d3f0}
.pp-tiers{list-style:none;padding:0;margin:14px 0 16px;display:grid;gap:6px;border-top:1px solid rgba(255,255,255,.12);padding-top:12px}
.pp-tiers li{display:flex;justify-content:space-between;color:#c9d3f0;font-size:.93rem}.pp-tiers li.on{color:#fff;font-weight:700}
.pp-sum .pp-btn.buy{width:100%}
.pp-all{margin-top:10px;width:100%;background:transparent;color:#fff;border:1px solid rgba(255,255,255,.35);border-radius:12px;padding:11px;font-weight:700;cursor:pointer;font-family:inherit}.pp-all:hover{border-color:#fff}
.pp-email{display:block;font-size:.88rem;color:#c9d3f0;margin:0 0 6px}.pp-email-in{width:100%;box-sizing:border-box;border:0;border-radius:10px;padding:12px 14px;font:inherit;margin-bottom:12px;color:var(--ink)}
.pp-msg{margin-top:10px;font-size:.9rem;color:#ffd9cc;min-height:1.2em}
.pp-secure{display:flex;align-items:center;gap:6px;justify-content:center;margin:12px 0 0;font-size:.8rem;color:#c9d3f0}.pp-secure svg{width:14px;height:14px}
.pp-soon{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.pp-soon-c{display:flex;flex-direction:column;gap:6px;background:#fff;border:1px solid var(--line);border-radius:16px;padding:18px;color:inherit;text-decoration:none;transition:border-color .15s,box-shadow .15s}
.pp-soon-c:hover{border-color:var(--blue-line);box-shadow:var(--shadow)}.pp-soon-c b{font-size:1.05rem;color:var(--ink)}.pp-soon-c small{color:var(--muted);flex:1}.pp-soon-c span{font-weight:700;color:var(--blue);font-size:.88rem}
.pp-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.pp-steps div{background:#fff;border:1px solid var(--line);border-radius:14px;padding:18px}.pp-steps b{display:block;margin-bottom:4px;color:var(--ink)}
@media(max-width:980px){.pp-soon{grid-template-columns:repeat(2,minmax(0,1fr))}}
.fd-sample.two{grid-template-columns:repeat(2,minmax(0,1fr))}
@media(max-width:900px){.fd-grid,.fd-sample,.fd-sample.two,.fd-more{grid-template-columns:1fr}}
@media(max-width:820px){.pp-hero .wrap,.pp-shop{grid-template-columns:1fr}.pp-steps,.pp-soon{grid-template-columns:1fr}.pp-sum{position:static}.fd-shot{max-height:380px}}
</style>`;
  const DL = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>`, CHK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`, LOCK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;
  const TRUST = `<ul class="fd-trust">${["Follows the Singapore MOE syllabus", "Made by Tutor Trust SG (UEN 53472477M)", "Instant PDF download", "Pay by PayNow or card"].map(t => `<li>${CHK}${t}</li>`).join("")}</ul>`;
  const SOON = [["Secondary 1", "sec1", "Maths, English, Chinese, Science, History and Social Studies for G1, G2 and G3"], ["JC (A-Level)", "jc", "H2 Maths, Economics, General Paper and the sciences"]];
  const S = {
    maths: { img: "", pages: "26 to 33", cover: k => `cover-${k}`, all: "all-6-topics", inside: ["inside-mistakes", "inside-questions", "inside-solutions"], insideFrom: "Fractions",
      h1: "PSLE Maths Power Pack: 100 questions per topic",
      lead: "Six printable PSLE Maths topic packs, from the basics to AL1 problem sums, with a step-by-step solution for every question. Created by Tutor Trust SG, checked by our ex-MOE tutors, following the Singapore MOE syllabus.",
      badges: ["100 questions per topic", "Full worked solutions", "Common mistakes and tutor tips"],
      title: "PSLE Maths Power Pack: 100 Questions per Topic | Tutor Trust SG",
      desc: "Printable PSLE Maths topic packs: 100 questions each on Fractions, Percentage, Ratio, Speed, Algebra and Circles, with worked solutions. Fractions free.",
      ld: "Six printable PSLE Maths topic packs (Fractions, Percentage, Ratio, Speed, Algebra, Circles), each with 100 questions in three levels, common mistakes, tutor tips and full worked solutions. Follows the Singapore MOE syllabus.",
      syllabus: "Yes. The questions follow the Singapore MOE Primary Mathematics syllabus for P5 and P6 and the style of PSLE Paper 2. The packs are created by Tutor Trust SG and checked by our ex-MOE tutors.",
      levels: "40 Foundation, 40 Standard and 20 Challenge", tutor: "PSLE Maths tutor" },
    science: { pages: "43 to 50", cover: k => `science/cover-${k}`, all: "science/all-topics", inside: ["science/inside-mistakes", "science/inside-questions", "science/inside-solutions"], insideFrom: "Heat",
      h1: "PSLE Science Power Pack: 100 questions per topic",
      lead: "Seven printable PSLE Science topic packs: multiple-choice questions like Booklet A, data and explain questions, and experiment questions for AL1, with model answers that use the key words PSLE markers look for. Created by Tutor Trust SG, following the Singapore MOE syllabus.",
      badges: ["100 questions per topic", "Model answers with marks shown", "Experiment and data questions"],
      title: "PSLE Science Power Pack: 100 Questions per Topic | Tutor Trust SG",
      desc: "Printable PSLE Science topic packs: 100 questions each on Heat, Light, Electrical Systems, Forces, Systems, Life Cycles and Food Webs, with model answers. Heat free.",
      ld: "Seven printable PSLE Science topic packs (Heat, Light, Electrical Systems, Magnets and Forces, Plant and Human Systems, Reproduction and Life Cycles, Food Webs and the Environment), each with 100 questions in three levels and full model answers. Follows the Singapore MOE syllabus.",
      syllabus: "Yes. The questions follow the Singapore MOE Primary Science syllabus (Diversity, Cycles, Systems, Energy and Interactions) and the style of the PSLE Science paper, with Booklet A multiple-choice questions and Booklet B open-ended questions.",
      levels: "40 Foundation multiple-choice, 40 Standard data and explain, and 20 Challenge experiment", tutor: "PSLE Science tutor" },
    english: { pages: "11 to 43", cover: k => `english/cover-${k}`, all: "english/all-topics", inside: ["english/inside-mistakes", "english/inside-questions", "english/inside-solutions"], insideFrom: "Grammar",
      h1: "PSLE English Power Pack: 100 questions per topic",
      lead: "Seven printable packs that cover every part of PSLE English Paper 2: grammar, vocabulary, cloze, editing, synthesis and transformation, visual text and comprehension, with an answer and a short reason for every question. Created by Tutor Trust SG, following the Singapore MOE syllabus.",
      badges: ["100 questions per topic", "Every part of Paper 2", "Answers with reasons"],
      title: "PSLE English Power Pack: 100 Questions per Topic | Tutor Trust SG",
      desc: "Printable PSLE English Paper 2 packs: grammar, vocabulary, cloze, editing, synthesis, visual text and comprehension, 100 questions each with answers. Grammar free.",
      ld: "Seven printable PSLE English Paper 2 practice packs (Grammar, Vocabulary, Cloze Passages, Editing, Synthesis and Transformation, Visual Text Comprehension, Comprehension Open-Ended), each with 100 questions and full answers. Follows the Singapore MOE English Language syllabus.",
      syllabus: "Yes. The packs follow the Singapore MOE English Language syllabus and the format of PSLE English Paper 2 (Language Use and Comprehension), from Booklet A multiple-choice questions to synthesis and open-ended comprehension.",
      levels: "40 Foundation, 40 Standard and 20 Challenge", tutor: "PSLE English tutor" },
    chinese: { pages: "12 to 35", cover: k => `chinese/cover-${k}`, all: "chinese/all-topics", inside: ["chinese/inside-mistakes", "chinese/inside-questions", "chinese/inside-solutions"], insideFrom: "词语与成语",
      h1: "PSLE Chinese Power Pack 华文: 100 questions per topic",
      lead: "Seven printable packs for PSLE Chinese Paper 2 (华文试卷二): 词语与成语, 语文应用, 短文填空, 完成对话, two reading comprehension packs and 作文好词好句, with an answer and a short explanation in Chinese for every question. Created by Tutor Trust SG, following the Singapore MOE syllabus.",
      badges: ["100 questions per topic", "Every part of Paper 2", "Answers explained in Chinese"],
      title: "PSLE Chinese Power Pack 华文: 100 Questions per Topic | Tutor Trust SG",
      desc: "Printable PSLE Chinese Paper 2 packs: 词语与成语, 语文应用, 短文填空, 完成对话, reading comprehension and 作文好词好句, 100 questions each. 词语与成语 free.",
      ld: "Seven printable PSLE Chinese Paper 2 practice packs (词语与成语 Vocabulary, 语文应用 Language Use, 短文填空 Passage Cloze, 完成对话 Dialogue, 阅读理解一 Reading MCQ, 阅读理解二 Reading Open-Ended, 作文好词好句 Composition), each with 100 questions and full answers. Follows the Singapore MOE syllabus.",
      syllabus: "Yes. The packs follow the Singapore MOE Chinese Language (华文) syllabus and the format of PSLE Chinese Paper 2 (语文应用 and 阅读理解), plus a composition pack for Paper 1. Explanations are written in simple Chinese, with English tips on the key pages.",
      levels: "40 Foundation, 40 Standard and 20 Challenge", tutor: "PSLE Chinese tutor" },
  };
  const freePdf = k => `downloads/${CAT.series[k].path}-${CAT.series[k].topics.find(t => t[0] === CAT.series[k].free)[1].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")}-free.pdf`;

  for (const [key, se] of Object.entries(CAT.series)) {
    const X = S[key], url = `/${se.path}/`, free = se.topics.find(t => t[0] === se.free), paid = se.topics.filter(t => t[0] !== se.free);
    const nAll = se.topics.length, nPaid = paid.length, freeName = free[1];
    const PRICE = Object.fromEntries(paid.map((_, i) => i + 1).map(n => [n, (n === nPaid ? C.all : C[n]) / 100]));
    const FAQS = [
      ["How do I get the PDFs after paying?", "Right after payment you see download buttons on the thank-you page, and we email the same download links to the email address you used at checkout. The links keep working for 12 months."],
      ["How can I pay?", "Checkout runs on a secure, licensed payment gateway. You can pay by PayNow or card. Tutor Trust SG never sees your card details."],
      ["What is inside each pack?", `Each topic has 100 PSLE-style questions: ${X.levels} questions. There are also key ideas with a worked example, a common mistakes page, tutor tips and a ${key === "maths" ? "step-by-step solution" : "full answer"} for every question.`],
      ["Does it follow the MOE syllabus?", X.syllabus],
      ["Can I print it?", "Yes. Each pack is an A4 PDF with space to write under every question, so you can print it or use it on a tablet. Please keep it for your own family's use."],
      [`Is the ${freeName} topic really free?`, `Yes. The whole ${freeName} pack (100 questions with answers) downloads straight away with no sign-up, so you can try it with your child before you buy other topics.`]];
    const fp = "../" + freePdf(key);
    const im = n => `../images/power-pack/${n}.webp`;
    const pick = paid.map(([k, n, d]) => `<label class="pp-topic" data-k="${k}"><input type="checkbox" value="${k}" aria-label="${esc(n)}"><img src="${im(X.cover(k))}" alt="${esc(n)} pack cover" width="64" height="91" loading="lazy"><span><b>${esc(n)}</b><small>${esc(d)}</small></span></label>`).join("\n          ");
    const others = Object.entries(CAT.series).filter(([k]) => k !== key).map(([k, v]) => [v.subject, k, CAT.series[k].topics.map(t => t[1]).slice(0, 4).join(", ") + " and more", `../${v.path}/`]);
    const main = `${CSS}<section class="pp-hero"><div class="wrap">
    <div>
      ${crumbs(1, [["Free Resources", "resources/"], ["Power Packs", "power-packs/"], [se.name]])}
      <h1>${esc(X.h1)}</h1>
      <p class="lead">${esc(X.lead)}</p>
      <ul class="pp-badges">${X.badges.map(b => `<li>${esc(b)}</li>`).join("")}</ul>
      <a class="fd-dl" href="${fp}" download data-cta="pp-free-download">${DL}Download the ${esc(freeName)} topic for free</a>
      <p class="fd-sub">The full ${esc(freeName)} pack: 100 questions with answers, no sign-up. Then pick more topics below.</p>
      <div class="pp-cta" style="margin-top:14px"><a class="pp-btn free" href="#buy" data-cta="pp-hero-buy">See all ${nAll} topics and prices</a></div>
      ${TRUST}
    </div>
    <div class="fd-shot"><span class="fd-ribbon">Sample page · free ${esc(freeName)} pack</span><img src="../images/power-pack/samples/${key}-card.webp" alt="A question from the free ${esc(freeName)} topic of the ${esc(se.name)}" loading="eager"></div>
  </div></section>
  <section class="section"><div class="wrap">
    <div class="section-head"><span class="eyebrow">Inside every pack</span><h2>Real questions from the ${esc(freeName)} pack</h2><p class="lead">Each topic is a ${X.pages} page A4 PDF: key ideas and a worked example, a common mistakes page, then 40 Foundation, 40 Standard and 20 Challenge questions, and ${key === "maths" ? "worked solutions" : "the answers"} at the back.</p></div>
    <div class="fd-sample">
      <figure><img src="../images/power-pack/samples/${key}-foundation.webp" alt="A Foundation question from the ${esc(X.insideFrom)} pack" loading="lazy"><figcaption>Foundation: the basics, step by step</figcaption></figure>
      <figure><img src="../images/power-pack/samples/${key}-challenge.webp" alt="A Challenge question from the ${esc(X.insideFrom)} pack" loading="lazy"><figcaption>Challenge: PSLE-style questions for AL1</figcaption></figure>
      <figure><img src="../images/power-pack/samples/${key}-solution.webp" alt="${key === "maths" ? "The worked solution" : "The model answer"} to that Challenge question" loading="lazy"><figcaption>${key === "maths" ? "A worked solution for every question" : "An answer and the marking points for every question"}</figcaption></figure>
    </div>
  </div></section>
  <section class="section white" id="buy"><div class="wrap">
    <div class="section-head"><span class="eyebrow">Pick your topics</span><h2>Buy the ${esc(se.name)}</h2><p class="lead">Choose the topics your child needs. The more you pick, the less each costs. The PDFs are emailed to you as soon as you pay.</p></div>
    <div class="pp-shop">
      <div>
        <div class="pp-free"><span aria-hidden="true">✓</span><img src="${im(X.cover(free[0]))}" alt="${esc(freeName)} pack cover" width="64" height="91" loading="lazy"><span><b>${esc(freeName)} topic: free download</b><small>${esc(free[2])} <a href="${fp}" download data-cta="pp-free-download-2">Download the ${esc(freeName)} topic for free</a></small></span></div>
          ${pick}
      </div>
      <aside class="pp-sum" aria-live="polite">
        <small>Your total</small><div class="amt" id="ppAmt">$0</div><small id="ppWhat">Tick a topic to start</small>
        <ul class="pp-tiers">${Object.entries(PRICE).map(([n, p]) => `<li data-n="${n}"><span>${+n === nPaid ? `All ${nAll} topics (${esc(freeName)} included)` : `${n} topic${n > 1 ? "s" : ""}`}</span><span>$${p.toFixed(2)}</span></li>`).join("")}</ul>
        <label class="pp-email" for="ppEmail">Email for your PDFs</label><input class="pp-email-in" id="ppEmail" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required>
        <button class="pp-btn buy" id="ppBuy" type="button" disabled>Buy and get the PDFs</button>
        <button class="pp-all" id="ppAll" type="button">Best value: all ${nAll} topics for $${euro(C.all).replace(/\.00$/, "")}</button>
        <p class="pp-msg" id="ppMsg"></p>
        <p class="pp-secure">${LOCK}Secure checkout by PayNow or card. We never see your card details.</p>
      </aside>
    </div>
  </div></section>
  <section class="section"><div class="wrap">
    <div class="section-head"><span class="eyebrow">More Power Packs</span><h2>Other PSLE subjects, and what's coming</h2><p class="lead">Every Power Pack has a free topic. Secondary 1 and JC packs are being written: tap one and we'll WhatsApp you when it's ready.</p></div>
    <div class="pp-soon">${others.map(([n, k, d, href]) => `<a class="pp-soon-c" href="${href}" data-cta="pp-other-${k}"><b>${esc(n)} Power Pack</b><small>${esc(d)}</small><span>Download a topic for free</span></a>`).join("")}${SOON.map(([n, k, d]) => `<a class="pp-soon-c" href="${waLink(`Hi Tutor Trust SG, please tell me when the ${n} Power Pack is ready.\nMy child's level: `)}" target="_blank" rel="noopener" data-cta="pp-soon-${k}"><b>${esc(n)}</b><small>${esc(d)}</small><span>Coming soon · tell me on WhatsApp</span></a>`).join("")}</div>
  </div></section>
  <section class="section white"><div class="wrap">
    <div class="section-head"><span class="eyebrow">How it works</span><h2>From checkout to printing in 2 minutes</h2></div>
    <div class="pp-steps"><div><b>1. Pick your topics</b>Tick the topics above, or take all ${nAll} for $${euro(C.all).replace(/\.00$/, "")}.</div><div><b>2. Pay securely</b>Pay by PayNow or card on a secure checkout page.</div><div><b>3. Download and print</b>Download straight away, and find the links in your email too.</div></div>
  </div></section>
  <section class="section"><div class="wrap narrow">
    <div class="section-head"><span class="eyebrow">FAQ</span><h2>Questions parents ask</h2></div>
    <div class="faq-list">${FAQS.map(([q, a]) => { const id = "q-" + q.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); return `<details class="faq-d" id="${id}"><summary><span>${esc(q)}</span><a class="faq-link" href="#${id}" aria-label="Link to this question">#</a></summary><div class="faq-a"><p>${esc(a)}</p></div></details>`; }).join("")}</div>
    <div class="callout" style="margin-top:26px"><div><h3>Want a tutor to go through it with your child?</h3><p>Tutor Trust SG matches you with a trusted ${X.tutor}, with $0 agency fee. Tell us your child's level and we'll send tutor profiles, usually within 24 hours.</p></div><a class="btn btn-wa" href="${waLink(`Hi Tutor Trust SG, I'm looking at the ${se.name} and I'd like a ${X.tutor}.\nMy child's level: `)}" target="_blank" rel="noopener" data-cta="pp-wa">${WA_ICON}<span>WhatsApp us</span></a></div>
  </div></section>
<script>
(function(){var P=${JSON.stringify(PRICE)},boxes=[].slice.call(document.querySelectorAll('.pp-topic input')),amt=document.getElementById('ppAmt'),what=document.getElementById('ppWhat'),buy=document.getElementById('ppBuy'),msg=document.getElementById('ppMsg');
function upd(){var on=boxes.filter(function(b){return b.checked}),n=on.length;boxes.forEach(function(b){b.closest('.pp-topic').classList.toggle('on',b.checked)});
 amt.textContent=n?'\\u0024'+P[n].toFixed(2):'\\u00240';what.textContent=n===${nPaid}?'All ${nAll} topics, ${freeName} included':n?on.map(function(b){return b.getAttribute('aria-label')}).join(', ')+(n<${nPaid}?' · add more to save':''):'Tick a topic to start';
 [].forEach.call(document.querySelectorAll('.pp-tiers li'),function(li){li.classList.toggle('on',+li.getAttribute('data-n')===n)});buy.disabled=!n;msg.textContent=''}
boxes.forEach(function(b){b.addEventListener('change',upd)});
document.getElementById('ppAll').addEventListener('click',function(){boxes.forEach(function(b){b.checked=true});upd();buy.focus()});
buy.addEventListener('click',function(){var t=boxes.filter(function(b){return b.checked}).map(function(b){return b.value}),em=document.getElementById('ppEmail');
 if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(em.value.trim())){msg.textContent='Please enter your email, so we can send you the PDFs.';em.focus();return}
 buy.disabled=true;buy.textContent='Opening secure checkout…';
 try{window.gtag&&gtag('event','begin_checkout',{currency:'SGD',value:P[t.length],items:t.map(function(x){return{item_id:x}})})}catch(e){}
 fetch('/api/pack-checkout',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({topics:t,email:em.value.trim()})}).then(function(r){return r.json().then(function(j){return{s:r.status,j:j}})}).then(function(x){
  if(x.j.url){location.href=x.j.url;return}
  if(x.s===400&&x.j.error){msg.textContent=x.j.error;buy.disabled=false;buy.textContent='Buy and get the PDFs';return}
  msg.innerHTML=x.s===503?'Online payment opens very soon. <a style="color:#ffd25a" href="${waLink(`Hi Tutor Trust SG, I would like to buy the ${se.name}.`)}" target="_blank" rel="noopener">WhatsApp us</a> to buy now and we will send the PDFs.':'Sorry, checkout did not open. Please try again or WhatsApp us.';buy.disabled=false;buy.textContent='Buy and get the PDFs'})
 .catch(function(){msg.textContent='Sorry, checkout did not open. Please check your connection and try again.';buy.disabled=false;buy.textContent='Buy and get the PDFs'})});
upd()})();
</script>`;
    writeOut(`${se.path}/index.html`, page({ depth: 1, nav: "resources", title: X.title, desc: X.desc, url, ogImage: BASE + `/images/power-pack/${X.all}.webp`, main,
      lds: [crumbLD([["Free Resources", "/resources/"], ["Power Packs", "/power-packs/"], [se.name, url]]),
        { "@context": "https://schema.org", "@type": "Product", name: se.name, image: BASE + `/images/power-pack/${X.all}.webp`, url: BASE + url, description: X.ld,
          brand: { "@type": "Brand", name: "Tutor Trust SG" },
          offers: { "@type": "AggregateOffer", priceCurrency: "SGD", lowPrice: euro(C[1]), highPrice: euro(C.all), offerCount: nPaid, availability: "https://schema.org/InStock", url: BASE + url + "#buy" } },
        { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }] }),
      ["tools/build-shop.js", "content/power-packs.json"]);
    /* thank-you page: shows download buttons for the paid session, not indexed and not in the sitemap */
  const ty = page({ depth: 2, nav: "resources", noindex: true, title: `Thank you: your ${se.name} | Tutor Trust SG`, desc: `Download your ${se.name} PDFs.`, url: url + "thank-you/",
    main: `${CSS}<section class="pp-hero"><div class="wrap" style="grid-template-columns:1fr"><div>
      <h1 id="tyH">Getting your packs…</h1><p class="lead" id="tyP">One moment while we confirm your payment.</p>
      <div class="pp-cta" id="tyL" style="flex-direction:column;align-items:flex-start"></div>
      <p style="margin-top:18px">Need help? <a href="${waLink(`Hi Tutor Trust SG, I bought the ${se.name} and need help with my download.`)}" target="_blank" rel="noopener">WhatsApp us</a>.</p></div></div></section>
<script>
(function(){var u=new URLSearchParams(location.search),s=u.get('session_id')||'',pp=u.get('pp')||'',H=document.getElementById('tyH'),P=document.getElementById('tyP'),L=document.getElementById('tyL'),n=0;
function go(){fetch('/api/pack-order?'+(pp?'pp='+encodeURIComponent(pp):'s='+encodeURIComponent(s))).then(function(r){return r.json()}).then(function(j){
 if(j.paid){H.textContent='Thank you! Your packs are ready';P.textContent=j.emailed?'We have also emailed these links to '+j.email+'. They keep working for 12 months.':'Download them below. Save this page, as the links keep working for 12 months.';
  L.innerHTML=j.files.map(function(f){return '<a class="pp-btn buy" href="'+f.url+'">Download '+f.name+' (PDF)</a>'}).join('');
  try{if(!sessionStorage.getItem('pp-'+(s||pp))){sessionStorage.setItem('pp-'+(s||pp),1);window.gtag&&gtag('event','purchase',{transaction_id:s||pp,currency:'SGD'})}}catch(e){}return}
 if(j.paid===false&&n++<20){P.textContent='Waiting for your payment to be confirmed…';setTimeout(go,3000);return}
 H.textContent='We could not find your order';P.textContent='If you have paid, please WhatsApp us and we will send your PDFs right away.'}).catch(function(){if(n++<5)setTimeout(go,3000)})}
go()})();
</script>` });
  fs.mkdirSync(path.join(OUT, se.path, "thank-you"), { recursive: true });
  fs.writeFileSync(path.join(OUT, se.path, "thank-you/index.html"), ty);
  }

  /* hub: free download first, real sample questions, then the paid topics */
  const fname = v => v.topics.find(t => t[0] === v.free)[1];
  const SUBJ_ORDER = ["maths", "science", "english", "chinese"].filter(k => CAT.series[k]);
  const hubCards = SUBJ_ORDER.map(k => { const v = CAT.series[k], fr = v.topics.find(t => t[0] === v.free);
    return `<article class="hp-card"><a class="hp-cover" href="../${v.path}/" tabindex="-1" aria-hidden="true"><img src="../images/power-pack/${S[k].cover(v.free)}.webp" alt="" width="130" height="184" loading="eager"></a>
      <div class="hp-body"><span class="hp-subj">${esc(v.subject)}</span><h2>${esc(fr[1])}</h2><p>100 questions · full answers · free</p>
      <a class="fd-dl" href="../${freePdf(k)}" download data-cta="pp-hub-free-${k}">${DL}Download free</a>
      <a class="hp-all" href="../${v.path}/" data-cta="pp-hub-more-${k}">All ${v.topics.length} topics from $${euro(C[1])} →</a></div></article>`; }).join("");
  const peek = SUBJ_ORDER.map((k, i) => { const v = CAT.series[k];
    return `<div class="hp-peek" id="peek-${k}" role="tabpanel" aria-label="${esc(v.subject)}"${i ? " hidden" : ""}>${["foundation", "challenge", "solution"].map((x, j) => `<figure><img src="../images/power-pack/samples/${k}-${x}.webp" alt="${esc(v.subject)} ${["Foundation question", "Challenge question", k === "maths" ? "worked solution" : "answer"][j]} from the free ${esc(fname(v))} pack" loading="lazy"><figcaption>${["Foundation", "Challenge (AL1)", "Full answer"][j]}</figcaption></figure>`).join("")}</div>`; }).join("");
  const tiers = Object.entries(C).map(([n, c]) => `<li><span>${n === "all" ? "Whole subject" : `${n} topic${+n > 1 ? "s" : ""}`}</span><b>$${euro(c).replace(/\.00$/, "")}</b></li>`).join("");
  const hubFaq = [["Are the free topics really free?", `Yes. The ${Object.values(CAT.series).map(v => `${fname(v)} (${v.subject})`).join(", ")} packs are complete: 100 questions each with full answers. They download straight away, with no sign-up.`],
    ["What is in a Power Pack?", "Each PSLE topic is a printable A4 PDF with 100 questions in three levels (Foundation, Standard and Challenge), key ideas with a worked example, a common mistakes page and full answers."],
    ["How much are the other topics?", `One topic is $${euro(C[1])}. The more topics you choose, the less each costs, and a whole subject is $${euro(C.all)}. The PDFs are emailed to you as soon as you pay.`],
    ["Which subjects are coming next?", "Secondary 1 and JC packs. Tap one of the 'coming soon' cards and we'll WhatsApp you when it is ready."]];
  writeOut("power-packs/index.html", page({ depth: 1, nav: "resources", title: "Free PSLE Practice Packs: Maths, Science, English & Chinese | Tutor Trust SG",
    desc: "Download a free PSLE topic pack for Maths (Fractions), Science (Heat), English (Grammar) and Chinese (词语与成语): 100 questions each with answers, no sign-up.", url: "/power-packs/",
    ogImage: BASE + "/images/power-pack/samples/maths-card.webp",
    main: `${CSS}<style>
.hp-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;margin-top:28px}
.hp-card{display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:18px;overflow:hidden;box-shadow:var(--shadow);transition:box-shadow .2s,transform .2s}
.hp-card:hover{box-shadow:var(--shadow-lg);transform:translateY(-2px)}
.hp-cover{display:flex;justify-content:center;background:#f1f4fb;padding:18px 0 0}.hp-cover img{width:130px;height:auto;border-radius:6px 6px 0 0;box-shadow:0 6px 18px rgba(18,26,51,.14)}
.hp-body{display:flex;flex-direction:column;gap:8px;padding:16px 18px 18px;flex:1}.hp-subj{font-size:.75rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--blue)}
.hp-body h2{margin:0;font-size:1.15rem}.hp-body p{margin:0;color:var(--muted);font-size:.9rem}.hp-body .fd-dl{margin-top:auto;width:100%}
.hp-all{font-weight:700;font-size:.9rem;color:var(--blue);text-decoration:none;text-align:center}.hp-all:hover{text-decoration:underline}
.hp-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;counter-reset:s;margin:0;padding:0;list-style:none}
.hp-steps li{background:#fff;border:1px solid var(--line);border-radius:16px;padding:20px;counter-increment:s}.hp-steps li:before{content:counter(s);display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--blue);color:#fff;font-weight:800;margin-bottom:10px}
.hp-steps b{display:block;margin-bottom:4px}.hp-steps span{color:var(--muted);font-size:.95rem}
.hp-tiers{display:flex;flex-wrap:wrap;gap:10px;margin:22px 0 0;padding:0;list-style:none}.hp-tiers li{display:flex;gap:10px;align-items:baseline;background:#fff;border:1px solid var(--line);border-radius:999px;padding:8px 16px}.hp-tiers li:last-child{background:var(--blue);border-color:var(--blue);color:#fff}.hp-tiers span{font-size:.9rem}
.hp-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 18px}.hp-tabs button{font:inherit;font-weight:600;padding:8px 16px;border-radius:999px;border:1px solid var(--line);background:#fff;cursor:pointer}.hp-tabs button[aria-selected="true"]{background:var(--blue);border-color:var(--blue);color:#fff}
.hp-peek{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;align-items:start}.hp-peek[hidden]{display:none}.hp-peek figure{margin:0;background:#fff;border:1px solid var(--line);border-radius:14px;padding:10px}.hp-peek img{width:100%;height:auto;border-radius:6px}.hp-peek figcaption{font-weight:600;font-size:.9rem;margin:8px 2px 0}
@media(max-width:1000px){.hp-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:700px){.hp-grid,.hp-steps,.hp-peek{grid-template-columns:1fr}.hp-card{flex-direction:row}.hp-cover{padding:14px 0 14px 14px;background:none}.hp-cover img{width:84px;border-radius:6px}}
</style><section class="fd-hero"><div class="wrap">
      ${crumbs(1, [["Free Resources", "resources/"], ["Power Packs"]])}
      <h1>Free PSLE practice packs</h1>
      <p class="lead">Pick a subject. The first topic is free: 100 questions with full answers, no sign-up.</p>
      ${TRUST}
      <div class="hp-grid">${hubCards}</div>
    </div></section>
    <section class="section white"><div class="wrap"><div class="section-head"><span class="eyebrow">How it works</span><h2>Try one topic free, then buy only what you need</h2></div>
      <ol class="hp-steps"><li><b>Download the free topic</b><span>The full PDF opens straight away.</span></li><li><b>Try it with your child</b><span>Mark it with the answers at the back.</span></li><li><b>Add the topics you need</b><span>Pay by PayNow or card, get the PDFs by email.</span></li></ol>
      <ul class="hp-tiers" aria-label="Prices">${tiers}</ul></div></section>
    <section class="section"><div class="wrap"><div class="section-head"><span class="eyebrow">See inside</span><h2>What the questions look like</h2></div>
      <div class="hp-tabs" role="tablist">${SUBJ_ORDER.map((k, i) => `<button type="button" role="tab" aria-selected="${i ? "false" : "true"}" aria-controls="peek-${k}">${esc(CAT.series[k].subject.replace("PSLE ", ""))}</button>`).join("")}</div>
      ${peek}
      <script>(function(){var bs=[].slice.call(document.querySelectorAll('.hp-tabs button'));bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){var on=x===b;x.setAttribute('aria-selected',on);document.getElementById(x.getAttribute('aria-controls')).hidden=!on})})})})();</script></div></section>
    <section class="section white"><div class="wrap"><div class="section-head"><span class="eyebrow">Coming soon</span><h2>Secondary 1 and JC packs</h2></div><div class="pp-soon" style="grid-template-columns:repeat(2,minmax(0,1fr))">${SOON.map(([n, k, d]) => `<a class="pp-soon-c" href="${waLink(`Hi Tutor Trust SG, please tell me when the ${n} Power Pack is ready.\nMy child's level: `)}" target="_blank" rel="noopener" data-cta="pp-hub-soon-${k}"><b>${esc(n)}</b><small>${esc(d)}</small><span>Tell me on WhatsApp</span></a>`).join("")}</div></div></section>
    <section class="section"><div class="wrap narrow"><div class="section-head"><span class="eyebrow">FAQ</span><h2>About the free packs</h2></div>
    <div class="faq-list">${hubFaq.map(([q, a]) => { const id = "q-" + q.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); return `<details class="faq-d" id="${id}"><summary><span>${esc(q)}</span><a class="faq-link" href="#${id}" aria-label="Link to this question">#</a></summary><div class="faq-a"><p>${esc(a)}</p></div></details>`; }).join("")}</div></div></section>`,
    lds: [crumbLD([["Free Resources", "/resources/"], ["Power Packs", "/power-packs/"]]),
      { "@context": "https://schema.org", "@type": "ItemList", name: "Free PSLE topic packs", itemListElement: Object.entries(CAT.series).map(([k, v], i) => ({ "@type": "ListItem", position: i + 1, name: `${v.subject}: ${fname(v)} (free)`, url: `${BASE}/${freePdf(k)}` })) },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: hubFaq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }] }),
    ["tools/build-shop.js", "content/power-packs.json"]);
};
