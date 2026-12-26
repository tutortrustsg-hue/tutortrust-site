/* PSLE Power Pack shop: one sales page per series (/psle-maths-power-pack/, /psle-science-power-pack/,
   /psle-english-power-pack/), each with a free topic, its thank-you page (noindex, not in the sitemap), and the
   /power-packs/ hub. The catalogue and prices are in content/power-packs.json, shared with netlify/lib/packs.mjs.
   Payment and delivery run in netlify/functions/pack-*.mjs and the webhooks. */
module.exports = ({ ROOT, OUT, BASE, esc, page, writeOut, crumbs, crumbLD, waLink, WA_ICON, ORG }) => {
  const fs = require("fs"), path = require("path");
  const CAT = JSON.parse(fs.readFileSync(path.join(ROOT, "content/power-packs.json"), "utf8"));
  const C = CAT.price, euro = c => (c / 100).toFixed(2);
  const CSS = `<style>
.pp-hero{background:linear-gradient(160deg,#fff4ec 0%,#f1ecff 100%);padding:34px 0 30px}
.pp-hero .wrap{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:30px;align-items:center}
.pp-hero h1{margin:6px 0 10px;font-size:clamp(30px,4.4vw,44px);line-height:1.1;color:#1d2b53}
.pp-hero p.lead{font-size:1.1rem;color:#3d4766;max-width:56ch}
.pp-hero img{width:100%;height:auto;border-radius:18px;box-shadow:0 16px 40px rgba(46,36,110,.18)}
.pp-badges{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 18px;padding:0;list-style:none}.pp-badges li{background:#fff;border-radius:99px;padding:6px 14px;font-weight:600;font-size:.92rem;color:#1d2b53;box-shadow:0 0 0 1px #e6e2f5}
.pp-cta{display:flex;flex-wrap:wrap;gap:12px}.pp-btn{display:inline-flex;align-items:center;gap:8px;border:0;border-radius:99px;padding:14px 24px;font-weight:700;font-size:1.05rem;text-decoration:none;cursor:pointer}
.pp-btn.buy{background:#ff6a3d;color:#fff;box-shadow:0 6px 0 #d9502c}.pp-btn.free{background:#fff;color:#1d2b53;box-shadow:0 0 0 2px #1d2b53 inset}
.pp-btn.buy:disabled{opacity:.55;cursor:not-allowed}
.pp-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.pp-grid img{width:100%;height:auto;border-radius:12px;box-shadow:0 6px 20px rgba(46,36,110,.14)}
.pp-grid figcaption{text-align:center;font-weight:600;margin-top:8px;color:#3d4766}
.pp-shop{background:#fff;border-radius:22px;box-shadow:0 0 0 1px #e6e2f5,0 14px 40px rgba(46,36,110,.10);padding:22px;display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);gap:24px}
.pp-topic{display:grid;grid-template-columns:28px 64px minmax(0,1fr);gap:12px;align-items:center;padding:12px;border-radius:14px;cursor:pointer;border:2px solid transparent}
.pp-topic:hover{background:#faf8ff}.pp-topic.on{border-color:#7c5cff;background:#f6f2ff}
.pp-topic input{width:22px;height:22px;accent-color:#7c5cff}.pp-topic img{width:64px;height:auto;border-radius:6px}
.pp-topic b{display:block;color:#1d2b53}.pp-topic small{color:#5b6787}
.pp-free{display:grid;grid-template-columns:28px 64px minmax(0,1fr);gap:12px;align-items:center;padding:12px;border-radius:14px;background:#effbf4}
.pp-free a{font-weight:700}.pp-free b,.pp-free small{display:block}.pp-free small{color:#3d4766}
.pp-sum{position:sticky;top:90px;align-self:start;background:#1d2b53;color:#fff;border-radius:18px;padding:20px}
.pp-sum .amt{font-size:2.4rem;font-weight:800;margin:4px 0}.pp-sum small{color:#c9d3f0}
.pp-tiers{list-style:none;padding:0;margin:12px 0 16px;display:grid;gap:6px}.pp-tiers li{display:flex;justify-content:space-between;color:#dfe6fb;font-size:.95rem}.pp-tiers li.on{color:#ffd25a;font-weight:700}
.pp-sum .pp-btn.buy{width:100%;justify-content:center}.pp-all{margin-top:10px;width:100%;background:transparent;color:#ffd25a;border:2px solid #ffd25a;border-radius:99px;padding:10px;font-weight:700;cursor:pointer}
.pp-email{display:block;font-size:.9rem;color:#c9d3f0;margin:0 0 6px}.pp-email-in{width:100%;box-sizing:border-box;border:0;border-radius:12px;padding:12px 14px;font:inherit;margin-bottom:12px;color:#1d2b53}
.pp-msg{margin-top:10px;font-size:.92rem;color:#ffd9cc;min-height:1.2em}
.pp-soon{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.pp-soon-c{display:flex;flex-direction:column;gap:6px;background:#fff;border-radius:16px;padding:18px;box-shadow:0 0 0 1px #e6e2f5;color:inherit;text-decoration:none;transition:box-shadow .2s}
.pp-soon-c:hover{box-shadow:0 0 0 2px #7c5cff,0 8px 22px rgba(46,36,110,.12)}.pp-soon-c b{font-size:1.1rem;color:#1d2b53}.pp-soon-c small{color:#5b6787;flex:1}.pp-soon-c span{font-weight:700;color:#1a8f4a;font-size:.9rem}
.pp-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.pp-steps div{background:#fff;border-radius:14px;padding:16px;box-shadow:0 0 0 1px #e6e2f5}.pp-steps b{display:block;margin-bottom:4px;color:#1d2b53}
@media(max-width:980px){.pp-soon{grid-template-columns:repeat(2,minmax(0,1fr))}}
.fd-hero{background:radial-gradient(1200px 500px at 10% -10%,#ffe7a3 0%,rgba(255,231,163,0) 60%),linear-gradient(160deg,#fff4ec 0%,#efeaff 100%);padding:40px 0 44px}
.fd-hero h1{font-size:clamp(32px,5vw,52px);line-height:1.06;margin:8px 0 12px;color:#1d2b53}.fd-hero .lead{font-size:1.15rem;max-width:62ch;color:#3d4766}
.fd-tag{display:inline-block;background:#e8590c;color:#fff;font-weight:800;letter-spacing:.06em;text-transform:uppercase;font-size:.8rem;padding:6px 12px;border-radius:99px}
.fd-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-top:26px}
.fd-card{display:flex;flex-direction:column;gap:10px;background:#fff;border-radius:22px;padding:20px;box-shadow:0 14px 36px rgba(46,36,110,.14);border:3px solid transparent}
.fd-card:hover{border-color:#ffc83d}.fd-card h2{margin:0;font-size:1.25rem;color:#1d2b53}.fd-card small{color:#5a6479}
.fd-card .fd-q{border-radius:14px;overflow:hidden;border:1px solid #eceff6;max-height:300px;position:relative}.fd-card .fd-q:after{content:"";position:absolute;left:0;right:0;bottom:0;height:60px;background:linear-gradient(rgba(255,255,255,0),#fff)}.fd-card .fd-q img{display:block;width:100%;height:auto}
.fd-dl{display:flex;align-items:center;justify-content:center;gap:10px;background:linear-gradient(180deg,#ffb020,#ff8a00);color:#1d1300;font-weight:900;font-size:1.08rem;padding:16px 18px;border-radius:16px;text-decoration:none;box-shadow:0 8px 0 #c86a00,0 14px 24px rgba(255,138,0,.35);text-align:center}
.fd-dl:hover{transform:translateY(-1px)}.fd-dl:active{transform:translateY(3px);box-shadow:0 4px 0 #c86a00}
.fd-chips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0;padding:0;list-style:none}.fd-chips li{background:#fff;border-radius:99px;padding:6px 14px;font-weight:700;color:#1d2b53;font-size:.92rem}
.fd-sample{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.fd-sample figure{margin:0;background:#fff;border-radius:18px;padding:12px;box-shadow:0 8px 24px rgba(46,36,110,.1)}
.fd-sample img{width:100%;height:auto;border-radius:10px;display:block}.fd-sample figcaption{font-weight:700;color:#1d2b53;margin-top:8px;font-size:.95rem}
.fd-more{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.fd-more a{display:block;background:#fff;border-radius:18px;padding:18px 20px;text-decoration:none;color:#1d2b53;box-shadow:0 8px 24px rgba(46,36,110,.1)}
.fd-more b{display:block;font-size:1.1rem}.fd-more span{display:block;color:#5a6479;margin:4px 0 10px}.fd-more em{font-style:normal;font-weight:800;color:#e8590c}
.pp-hero .fd-dl{font-size:1.15rem;padding:18px 24px}.pp-hero .fd-shot{background:#fff;border-radius:20px;padding:14px;box-shadow:0 16px 40px rgba(46,36,110,.18);position:relative;max-height:520px;overflow:hidden}
.pp-hero .fd-shot img{box-shadow:none;border-radius:10px}.fd-ribbon{position:absolute;top:-12px;left:18px;background:#e8590c;color:#fff;font-weight:900;padding:6px 14px;border-radius:99px;font-size:.85rem;box-shadow:0 6px 14px rgba(232,89,12,.35)}
.fd-quick{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0 4px}.fd-quick a{background:#ff8a00;color:#1d1300;font-weight:900;text-decoration:none;padding:12px 16px;border-radius:12px;box-shadow:0 5px 0 #c86a00}
@media(max-width:900px){.fd-grid,.fd-sample,.fd-more{grid-template-columns:1fr}.fd-quick a{flex:1 1 100%;text-align:center}}
@media(max-width:820px){.pp-hero .wrap,.pp-shop{grid-template-columns:1fr}.pp-grid,.pp-steps,.pp-soon{grid-template-columns:1fr}.pp-sum{position:static}}
</style>`;
  const SOON = [["PSLE Chinese 华文", "chinese", "词语、语文应用、阅读理解和作文好词好句"], ["Secondary 1", "sec1", "Maths, English, Chinese, Science, History and Social Studies for G1, G2 and G3"], ["JC (A-Level)", "jc", "H2 Maths, Economics, General Paper and the sciences"]];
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
  };
  const freePdf = k => `downloads/${CAT.series[k].path}-${CAT.series[k].topics.find(t => t[0] === CAT.series[k].free)[1].toLowerCase().replace(/[^a-z0-9]+/g, "-")}-free.pdf`;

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
      <a class="fd-dl" href="${fp}" download data-cta="pp-free-download">⬇ Download the ${esc(freeName)} topic for free</a>
      <p style="margin:10px 0 0;color:#5a6479">The full ${esc(freeName)} pack: 100 questions with answers, no sign-up. Then pick more topics below.</p>
      <div class="pp-cta" style="margin-top:14px"><a class="pp-btn free" href="#buy" data-cta="pp-hero-buy">See all ${nAll} topics and prices</a></div>
    </div>
    <div class="fd-shot"><span class="fd-ribbon">From the free ${esc(freeName)} pack</span><img src="../images/power-pack/samples/${key}-card.webp" alt="A question from the free ${esc(freeName)} topic of the ${esc(se.name)}" loading="eager"></div>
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
        <small>Secure checkout. Pay by PayNow or card.</small>
      </aside>
    </div>
  </div></section>
  <section class="section"><div class="wrap">
    <div class="section-head"><span class="eyebrow">More Power Packs</span><h2>Other PSLE subjects, and what's coming</h2><p class="lead">Every Power Pack has a free topic. Chinese, Secondary 1 and JC packs are being written: tap one and we'll WhatsApp you when it's ready.</p></div>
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
  const fdCards = Object.entries(CAT.series).map(([k, v]) => `<div class="fd-card"><span class="fd-tag">Free · ${esc(v.subject)}</span>
      <h2>${esc(fname(v))} topic: 100 questions</h2><small>${esc(v.topics.find(t => t[0] === v.free)[2])}</small>
      <div class="fd-q"><img src="../images/power-pack/samples/${k}-card.webp" alt="A question from the free ${esc(fname(v))} topic (${esc(v.subject)})" loading="eager"></div>
      <a class="fd-dl" href="../${freePdf(k)}" download data-cta="pp-hub-free-${k}">⬇ Download the ${esc(fname(v))} topic for free</a></div>`).join("");
  const samples = Object.entries(CAT.series).map(([k, v]) => `<figure><img src="../images/power-pack/samples/${k}-solution.webp" alt="${k === "maths" ? "Worked solution" : "Model answer"} from the free ${esc(fname(v))} topic" loading="lazy"><figcaption>${esc(v.subject)}: ${k === "maths" ? "a worked solution for every question" : "answers with the marking points"}</figcaption></figure>`).join("");
  const more = Object.entries(CAT.series).map(([k, v]) => `<a href="../${v.path}/" data-cta="pp-hub-more-${k}"><b>${esc(v.name)}</b><span>${v.topics.length - 1} more topics: ${esc(v.topics.filter(t => t[0] !== v.free).map(t => t[1]).join(", "))}.</span><em>$${euro(C[1])} a topic · all ${v.topics.length} for $${euro(C.all).replace(/\.00$/, "")}</em></a>`).join("");
  const hubFaq = [["Are the free topics really free?", `Yes. The ${Object.values(CAT.series).map(v => `${fname(v)} (${v.subject})`).join(", ")} packs are complete: 100 questions each with full answers. They download straight away, with no sign-up.`],
    ["What is in a Power Pack?", "Each PSLE topic is a printable A4 PDF with 100 questions in three levels (Foundation, Standard and Challenge), key ideas with a worked example, a common mistakes page and full answers."],
    ["How much are the other topics?", `One topic is $${euro(C[1])}. The more topics you choose, the less each costs, and a whole subject is $${euro(C.all)}. The PDFs are emailed to you as soon as you pay.`],
    ["Which subjects are coming next?", "PSLE Chinese, then Secondary 1 and JC packs. Tap one of the 'coming soon' cards and we'll WhatsApp you when it is ready."]];
  writeOut("power-packs/index.html", page({ depth: 1, nav: "resources", title: "Free PSLE Practice Packs: Download a Topic Free | Tutor Trust SG",
    desc: "Download a free PSLE topic pack for Maths (Fractions), Science (Heat) and English (Grammar): 100 questions each with full answers, no sign-up. More topics from $7.90.", url: "/power-packs/",
    ogImage: BASE + "/images/power-pack/samples/maths-card.webp",
    main: `${CSS}<section class="fd-hero"><div class="wrap">
      ${crumbs(1, [["Free Resources", "resources/"], ["Power Packs"]])}
      <span class="fd-tag">Free download · no sign-up</span>
      <h1>Download a free PSLE topic pack: 100 questions with answers</h1>
      <p class="lead">Pick a subject and the full PDF downloads straight away. Print it, try it with your child tonight, and come back for the other topics when you're ready.</p>
      <div class="fd-quick">${Object.entries(CAT.series).map(([k, v]) => `<a href="../${freePdf(k)}" download data-cta="pp-hub-quick-${k}">⬇ ${esc(v.subject.replace("PSLE ", ""))}: ${esc(fname(v))}</a>`).join("")}</div>
      <ul class="fd-chips"><li>100 questions per topic</li><li>Foundation to AL1 Challenge</li><li>Full answers and worked solutions</li><li>Follows the MOE syllabus</li></ul>
      <div class="fd-grid">${fdCards}</div>
    </div></section>
    <section class="section white"><div class="wrap"><div class="section-head"><span class="eyebrow">See inside</span><h2>Every question comes with a full answer</h2><p class="lead">These are real answers from the free packs, so you can mark your child's work and see exactly where marks are won or lost.</p></div>
      <div class="fd-sample">${samples}</div></div></section>
    <section class="section"><div class="wrap"><div class="section-head"><span class="eyebrow">Liked the free topic?</span><h2>Get the other topics</h2><p class="lead">Each subject has six more topics. Choose only the ones your child needs.</p></div>
      <div class="fd-more">${more}</div></div></section>
    <section class="section white"><div class="wrap"><div class="section-head"><span class="eyebrow">Coming soon</span><h2>Chinese, Secondary 1 and JC</h2></div><div class="pp-soon" style="grid-template-columns:repeat(3,minmax(0,1fr))">${SOON.map(([n, k, d]) => `<a class="pp-soon-c" href="${waLink(`Hi Tutor Trust SG, please tell me when the ${n} Power Pack is ready.\nMy child's level: `)}" target="_blank" rel="noopener" data-cta="pp-hub-soon-${k}"><b>${esc(n)}</b><small>${esc(d)}</small><span>Tell me on WhatsApp</span></a>`).join("")}</div></div></section>
    <section class="section"><div class="wrap narrow"><div class="section-head"><span class="eyebrow">FAQ</span><h2>About the free packs</h2></div>
    <div class="faq-list">${hubFaq.map(([q, a]) => { const id = "q-" + q.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); return `<details class="faq-d" id="${id}"><summary><span>${esc(q)}</span><a class="faq-link" href="#${id}" aria-label="Link to this question">#</a></summary><div class="faq-a"><p>${esc(a)}</p></div></details>`; }).join("")}</div></div></section>`,
    lds: [crumbLD([["Free Resources", "/resources/"], ["Power Packs", "/power-packs/"]]),
      { "@context": "https://schema.org", "@type": "ItemList", name: "Free PSLE topic packs", itemListElement: Object.entries(CAT.series).map(([k, v], i) => ({ "@type": "ListItem", position: i + 1, name: `${v.subject}: ${fname(v)} (free)`, url: `${BASE}/${freePdf(k)}` })) },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: hubFaq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }] }),
    ["tools/build-shop.js", "content/power-packs.json"]);
};
