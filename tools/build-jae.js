/* O-Level L1R5 / ELR2B2 calculator (/l1r5-calculator/) and JC cut-off points (/jc-cut-off-points/).
   Data: content/settings/jc-cut-off-points.json, copied from MOE's 2027 JAE course list ("net L1R5 range for previous (2026) JAE").
   Rules follow MOE's JC admission and polytechnic aggregate pages (checked Dec 2026):
   - JC: gross L1R5 <= 20 + English 1-6, any Maths 1-7, MTL 1-7 (Higher MTL 1-8). L1 = English or Higher MTL; R1 = Humanities / Higher Art / Higher Music;
     R2 = Maths or Science; R3 = Humanities, Maths or Science; R4, R5 = any other subjects. Bonus points (max 4): CCA Excellent 2 / Good 1,
     English and Higher MTL both 1-6: 2, affiliated JC as 1st choice: 2.
   - Poly: net ELR2B2 <= 26 (Nursing ELR2B2-C <= 28). EL + R1 (1st group) + R2 (2nd group) + 2 best other subjects, minus CCA bonus (max 2).
   To update after the next JAE: replace the JSON and rebuild. */
module.exports = ({ ROOT, BASE, esc, page, writeOut, crumbs, crumbLD, waLink, WA_ICON, ORG }) => {
  const fs = require("fs"), path = require("path");
  const D = JSON.parse(fs.readFileSync(path.join(ROOT, "content/settings/jc-cut-off-points.json"), "utf8"));
  const SLUG = n => n.toLowerCase().replace(/['’.]/g, "").replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const C = D.colleges, MI = D.mi, JAE = D.jae, NEXT = +JAE + 1;
  const short = n => n.replace(" Junior College", " JC");
  const rng = c => c ? `${c.lo} to ${c.hi}${c.vacant ? "*" : ""}` : "–";
  const sci = C.filter(c => c.science || c.ib).map(c => ({ n: c.name, v: (c.science || c.ib).hi, ib: !c.science })).sort((a, b) => a.v - b.v || a.n.localeCompare(b.n));
  const arts = C.filter(c => c.arts).map(c => ({ n: c.name, v: c.arts.hi })).sort((a, b) => a.v - b.v || a.n.localeCompare(b.n));
  const list = a => a.length > 1 ? a.slice(0, -1).join(", ") + " and " + a[a.length - 1] : a[0];
  const top = (arr, k) => list(arr.filter(x => x.v <= arr[0].v + k).map(x => `${short(x.n)}${x.ib ? " (IB)" : ""} (${x.v})`));
  const srcLine = `Source: MOE's ${NEXT} JAE course list, net L1R5 range for the previous (${JAE}) JAE. Checked by Tutor Trust SG on ${new Date(D.checked).toLocaleDateString("en-SG", { day: "numeric", month: "long", year: "numeric" })}. * Places were left after posting, so MOE shows the cut-off as 20.`;
  const jcTable = `<div class="cop-wrap" style="max-height:none"><table class="cop-t"><caption class="sr-only">Junior college cut-off points, net L1R5 ranges in the ${JAE} JAE</caption>
    <thead><tr><th scope="col">College</th><th scope="col">Arts (net L1R5)</th><th scope="col">Science (net L1R5)</th><th scope="col">IB (net L1R5)</th></tr></thead><tbody>
${C.slice().sort((a, b) => ((a.science || a.ib).hi - (b.science || b.ib).hi) || a.name.localeCompare(b.name)).map(c => `      <tr><th scope="row" style="font-weight:600"><a href="../junior-colleges/${SLUG(c.name)}/">${esc(c.name)}</a></th><td class="c">${c.arts ? `<b>${c.arts.hi}${c.arts.vacant ? "*" : ""}</b><small>${rng(c.arts)} · ${c.arts.code}</small>` : "–"}</td><td class="c">${c.science ? `<b>${c.science.hi}</b><small>${rng(c.science)} · ${c.science.code}</small>` : "–"}</td><td class="c">${c.ib ? `<b>${c.ib.hi}</b><small>${rng(c.ib)} · ${c.ib.code}</small>` : "–"}</td></tr>`).join("\n")}
      <tr><th scope="row" style="font-weight:600">${MI.name} <small style="display:block;color:var(--muted);font-weight:500">3 years · uses net L1R4</small></th><td class="c"><b>${MI.arts.hi}</b><small>${rng(MI.arts)} · ${MI.arts.code}</small></td><td class="c"><b>${MI.science.hi}*</b><small>${rng(MI.science)} · ${MI.science.code}</small></td><td class="c"><small>Commerce ${rng(MI.commerce)} · ${MI.commerce.code}</small></td></tr>
    </tbody></table></div>`;
  const CSS = `<style>
.cop-t{width:100%;border-collapse:collapse;background:#fff;font-size:.93rem}.cop-t th,.cop-t td{padding:8px 10px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}.cop-t thead th{background:var(--blue-soft);font-size:.85rem}.cop-t td.c{text-align:center}.cop-t td small{display:block;color:var(--muted);font-size:.78rem}.cop-t td b{font-size:1.05rem}
.cop-wrap{overflow:auto;border:1px solid var(--line);border-radius:var(--radius-sm)}.cop-src{font-size:.88rem;color:var(--muted);margin-top:10px}
.lc{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:26px;align-items:start}
.lc-form{background:var(--blue-deep);color:#fff;border-radius:var(--radius);padding:22px;box-shadow:var(--shadow-lg)}.lc-form h2{color:#fff;font-size:1.3rem;margin:4px 0 12px}
.lc-rows{display:grid;gap:8px}.lc-r{display:grid;grid-template-columns:1fr 92px 34px;gap:8px}.lc-r select{padding:9px 10px;border-radius:10px;border:0;font:inherit;min-width:0}
.lc-r button{border:0;border-radius:10px;background:rgba(255,255,255,.15);color:#fff;font-weight:800;cursor:pointer}
.lc-add{margin-top:10px;background:transparent;border:1px dashed rgba(255,255,255,.5);color:#fff;border-radius:10px;padding:9px;width:100%;font:inherit;font-weight:700;cursor:pointer}
.lc-opts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}.lc-opts label{font-weight:700;font-size:.9rem}.lc-opts select{width:100%;padding:9px 10px;border-radius:10px;border:0;font:inherit;margin-top:4px}
.lc-out .box{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:18px 20px;box-shadow:var(--shadow);margin-bottom:16px}.lc-out h3{margin:0 0 6px;font-size:1.15rem}
.lc-big{display:flex;gap:16px;flex-wrap:wrap;margin:6px 0 10px}.lc-big div{background:var(--blue-soft);border-radius:14px;padding:10px 14px;min-width:120px}.lc-big b{display:block;font-size:1.9rem;color:var(--blue);line-height:1.1}.lc-big span{font-size:.85rem;color:var(--muted)}
.lc-use{font-size:.88rem;color:var(--muted)}.lc-l{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:6px}.lc-l li{display:flex;justify-content:space-between;gap:10px;padding:8px 12px;border:1px solid var(--line);border-radius:10px;background:#fbfcfe;font-size:.95rem}.lc-l li span{color:var(--muted);white-space:nowrap;font-size:.88rem}
.lc-l li.ok{border-color:#b7ebc9;background:#f0fdf4}.lc-l li.tie{border-color:#f1d98a;background:#fffbeb}.lc-warn{color:#be123c;font-weight:700}
.al-t{border-collapse:collapse;background:#fff;width:100%}.al-t td,.al-t th{border:1px solid var(--line);padding:8px 12px;text-align:left}.al-t th{background:var(--blue-soft)}
@media(max-width:900px){.lc{grid-template-columns:1fr}}@media(max-width:640px){.lc-opts{grid-template-columns:1fr}.lc-l li{flex-direction:column;gap:2px}.cop-t{font-size:.85rem}.cop-t th,.cop-t td{padding:7px 6px}}
</style>`;
  const bonusTable = `<table class="al-t"><caption class="sr-only">JAE bonus points</caption><thead><tr><th scope="col">Bonus</th><th scope="col">JC (L1R5)</th><th scope="col">Polytechnic (ELR2B2)</th></tr></thead><tbody>
<tr><td>CCA grade Excellent</td><td>2</td><td>2</td></tr><tr><td>CCA grade Good</td><td>1</td><td>1</td></tr>
<tr><td>English and Higher Mother Tongue, both grade 1 to 6</td><td>2</td><td>–</td></tr>
<tr><td>Chinese or Malay (Special Programme), or Bahasa Indonesia, grade 1 to 6</td><td>2</td><td>–</td></tr>
<tr><td>Affiliated JC chosen as 1st choice</td><td>2</td><td>–</td></tr>
<tr><th scope="row">Maximum</th><td><b>4</b></td><td><b>2</b></td></tr></tbody></table>
<p style="margin-top:8px">Bonus points are subtracted from the gross score to give the net score used for posting. They do not help a student meet the gross L1R5 limit of 20.</p>`;

  /* ---------------------------------------------------------------- 1. Calculator */
  {
    const url = "/l1r5-calculator/";
    const SUBJ = [ // [name, tags]  E=English, H=Humanities for L1R5 R1, HR=Higher Art/Music (R1), M=Maths, S=Science, HM=Higher MTL, MT=MTL, lang
      ["English Language", "E"], ["E-Math (Mathematics)", "M"], ["A-Math (Additional Mathematics)", "M"],
      ["Physics", "S"], ["Chemistry", "S"], ["Biology", "S"], ["Science (Physics, Chemistry)", "S"], ["Science (Chemistry, Biology)", "S"], ["Science (Physics, Biology)", "S"],
      ["Combined Humanities (Social Studies + elective)", "H"], ["Geography", "H"], ["History", "H"], ["Literature in English", "H"], ["Literature in Chinese", "H"],
      ["Chinese", "MT:zh"], ["Malay", "MT:ms"], ["Tamil", "MT:ta"], ["Higher Chinese", "HM:zh"], ["Higher Malay", "HM:ms"], ["Higher Tamil", "HM:ta"],
      ["Principles of Accounts", "O"], ["Art", "O"], ["Higher Art", "HR"], ["Music", "O"], ["Higher Music", "HR"], ["Design & Technology", "O"], ["Food & Nutrition", "O"], ["Computing", "O"]];
    // polytechnic relevant-subject groups (from the polytechnics' ELR2B2 tables)
    const P = { A1: ["Combined Humanities (Social Studies + elective)", "Geography", "History", "Literature in English", "Literature in Chinese", "Art", "Higher Art", "Music", "Higher Music"],
      A2: ["E-Math (Mathematics)", "A-Math (Additional Mathematics)", "Combined Humanities (Social Studies + elective)", "Geography", "History", "Literature in English", "Literature in Chinese", "Art", "Higher Art", "Music", "Higher Music", "Principles of Accounts", "Design & Technology", "Food & Nutrition", "Chinese", "Malay", "Tamil", "Higher Chinese", "Higher Malay", "Higher Tamil"],
      B2: ["Combined Humanities (Social Studies + elective)", "Geography", "History", "Literature in English", "Literature in Chinese", "Art", "Higher Art", "Music", "Higher Music", "Principles of Accounts"],
      C2: ["Physics", "Chemistry", "Biology", "Science (Physics, Chemistry)", "Science (Chemistry, Biology)", "Science (Physics, Biology)", "Computing", "Design & Technology", "Food & Nutrition"],
      D2: ["Physics", "Chemistry", "Biology", "Science (Physics, Chemistry)", "Science (Chemistry, Biology)", "Science (Physics, Biology)", "Computing", "Design & Technology", "Food & Nutrition", "Art", "Higher Art"] };
    const MATHS = ["E-Math (Mathematics)", "A-Math (Additional Mathematics)"];
    const GROUPS = { A: [P.A1, P.A2], B: [MATHS, P.B2], C: [MATHS, P.C2], D: [MATHS, P.D2] };
    const DATA = JSON.stringify({ subj: SUBJ, groups: GROUPS, jc: C.map(c => [c.name, c.arts && c.arts.hi, c.science && c.science.hi, c.ib && c.ib.hi, c.arts && c.arts.vacant]) }).replace(/</g, "\\u003c");
    const DEF = [["English Language", 3], ["E-Math (Mathematics)", 2], ["A-Math (Additional Mathematics)", 3], ["Physics", 3], ["Chemistry", 2], ["Combined Humanities (Social Studies + elective)", 4], ["Chinese", 3]];
    const ans = `L1R5 is English (or Higher Mother Tongue) plus 5 relevant subjects: R1 a Humanities subject, R2 Maths or a Science, R3 a Humanities, Maths or Science subject, and R4 and R5 any two other subjects. Grades count as points (A1 = 1 to F9 = 9), so the lower the better. To be eligible for junior college, the gross L1R5 must be 20 or better, with English grade 1 to 6, any Maths grade 1 to 7 and Mother Tongue grade 1 to 7 (Higher Mother Tongue 1 to 8). Up to 4 bonus points are then subtracted to give the net L1R5 used for posting. In the ${JAE} JAE, Science cut-offs ranged from ${sci[0].v} to ${sci[sci.length - 1].v} and Arts cut-offs from ${arts[0].v} to ${arts[arts.length - 1].v}.`;
    const FAQS = [
      ["How do I calculate my L1R5?", "Add the grade points of English (or Higher Mother Tongue), one Humanities subject, one Maths or Science subject, one more Humanities, Maths or Science subject, and your best two other subjects. A1 = 1, A2 = 2, B3 = 3, B4 = 4, C5 = 5, C6 = 6, D7 = 7, E8 = 8, F9 = 9. Each subject can only be used once."],
      ["What L1R5 do I need for junior college?", `A gross L1R5 of 20 or better, plus English grade 1 to 6, Maths 1 to 7 and Mother Tongue 1 to 7 (Higher Mother Tongue 1 to 8). To get into a specific JC you need to beat its cut-off: in the ${JAE} JAE these ranged from ${sci[0].v} (Science at ${list(sci.filter(x => x.v === sci[0].v).map(x => short(x.n)))}) to 20.`],
      ["What is ELR2B2?", "ELR2B2 is the polytechnic aggregate: English, two relevant subjects (one from each relevant group for the course's aggregate type A, B, C or D) and the best two other subjects. You need a net ELR2B2 of 26 or better (28 for Nursing), plus the course's minimum entry requirements."],
      ["How many bonus points can I get?", "For JC, up to 4: CCA Excellent (2) or Good (1), English and Higher Mother Tongue both grade 1 to 6 (2), Chinese or Malay Special Programme or Bahasa Indonesia (2), and choosing your affiliated JC first (2). For polytechnic, only CCA bonus points count, up to 2."],
      ["Which JC has the lowest cut-off point?", `In the ${JAE} JAE: Science ${top(sci, 0)}; Arts ${top(arts, 0)}.`],
      ["Is L1R5 changing?", "Yes. From the 2028 JAE, MOE will change the JC admission criterion from L1R5 of 20 or better to L1R4 of 16 or better. Students in the 2027 JAE still use L1R5."],
      ["Do these cut-off points apply to the O-Level results released in January?", `They are last year's (${JAE} JAE) cut-offs, which MOE publishes as a guide for the ${NEXT} JAE. Actual cut-offs depend on that year's results and course choices.`],
    ];
    const opt = sel => `<option value="">Choose a subject</option>${SUBJ.map(([n]) => `<option${n === sel ? " selected" : ""}>${esc(n)}</option>`).join("")}`;
    const gopt = g => [1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => `<option value="${k}"${k === g ? " selected" : ""}>${["A1", "A2", "B3", "B4", "C5", "C6", "D7", "E8", "F9"][k - 1]}</option>`).join("");
    const main = `${CSS}<section class="page-hero"><div class="wrap">
    ${crumbs(1, [["Free Resources", "resources/"], ["L1R5 Calculator"]])}
    <h1>L1R5 and ELR2B2 Calculator (with JC Cut-Off Points)</h1>
    <p>Enter your O-Level grades to get your best L1R5 and ELR2B2-A, B, C and D scores, bonus points, and which junior colleges your net L1R5 met in the ${JAE} JAE. Free, no sign-up.</p>
    <p style="font-size:.95rem"><b>2026 O-Level results:</b> due 13 to 15 January 2027 (tentative). See <a href="${"../"}resources/o-level-results-2027-jae-guide/">results day and JAE 2027: what to do next</a>.</p>
  </div></section>
  <section class="section"><div class="wrap">
    <div class="lc" id="calculator">
      <form class="lc-form" onsubmit="return false"><span class="eyebrow">Your grades</span><h2>O-Level (or prelim) results</h2>
        <div class="lc-rows" id="lcRows">${DEF.map(([s, g]) => `<div class="lc-r"><select aria-label="Subject">${opt(s)}</select><select aria-label="Grade">${gopt(g)}</select><button type="button" aria-label="Remove subject">×</button></div>`).join("")}</div>
        <button type="button" class="lc-add" id="lcAdd">+ Add a subject</button>
        <div class="lc-opts"><label>CCA grade<select id="lcCCA"><option value="0">No bonus</option><option value="1">Good (1 point)</option><option value="2" selected>Excellent (2 points)</option></select></label>
        <label>Affiliated JC as 1st choice?<select id="lcAff"><option value="0">No</option><option value="2">Yes (2 points)</option></select></label></div>
      </form>
      <div class="lc-out" id="lcOut" aria-live="polite"><noscript><p>Turn on JavaScript to use the calculator. The JC cut-off points are in the table below.</p></noscript></div>
    </div>
    <div class="answer-box"><h2>How L1R5 is calculated</h2><p>${esc(ans)}</p></div>
  </div></section>
  <section class="section white"><div class="wrap">
    <div class="section-head"><span class="eyebrow">${JAE} JAE</span><h2 id="jc-cut-off-points">Junior College Cut-Off Points (Net L1R5)</h2><p class="lead">The net L1R5 of the first and last student admitted to each course in the ${JAE} JAE. The bold number is the cut-off point; lower is harder. <a href="../jc-cut-off-points/">JC cut-off points explained →</a></p></div>
    ${jcTable}
    <p class="cop-src">${esc(srcLine)}</p>
  </div></section>
  <section class="section"><div class="wrap narrow">
    <h2 id="bonus-points">JAE Bonus Points</h2>
    ${bonusTable}
    <h2 id="elr2b2" style="margin-top:30px">ELR2B2 Aggregate Types</h2>
    <div style="overflow-x:auto"><table class="al-t"><thead><tr><th scope="col">Type</th><th scope="col">1st relevant subject</th><th scope="col">2nd relevant subject</th><th scope="col">Typical courses</th></tr></thead><tbody>
      <tr><td>ELR2B2-A</td><td>Art, Music or a Humanities subject</td><td>Maths, Humanities, Art, Music, POA, D&amp;T, F&amp;N or a Mother Tongue</td><td>Humanities, social sciences, early childhood</td></tr>
      <tr><td>ELR2B2-B</td><td>E-Math or A-Math</td><td>A Humanities subject, Art, Music or POA</td><td>Business, accountancy, finance</td></tr>
      <tr><td>ELR2B2-C</td><td>E-Math or A-Math</td><td>A Science, Computing, D&amp;T or F&amp;N</td><td>Engineering, IT, applied and health sciences</td></tr>
      <tr><td>ELR2B2-D</td><td>E-Math or A-Math</td><td>A Science, Art, Computing, D&amp;T or F&amp;N</td><td>Design and media</td></tr></tbody></table></div>
    <p style="margin-top:8px">Each course lists its aggregate type and minimum entry requirements on MOE CourseFinder. Check the exact course before you apply.</p>
  </div></section>
  <section class="section white"><div class="wrap">
    <div class="callout"><div><h3>One grade better = one point off your L1R5</h3><p>In Sec 3 or Sec 4? Tell us your current grades and target JC or poly course and we'll send suitable O-Level tutor profiles within 24 hours. Matching is free.</p></div>
      <div class="btn-row"><a class="btn btn-wa" href="${waLink("Hi Tutor Trust SG, I used your L1R5 calculator. I'm in Sec __ and my L1R5 is about __. I'm aiming for ____. Subjects that need help: ")}" target="_blank" rel="noopener" data-cta="l1r5-callout-wa">${WA_ICON}<span>Get a tutor shortlist</span></a><a class="btn btn-outline" href="../contact/">Request a tutor</a></div></div>
  </div></section>
  <section class="section" id="faq"><div class="wrap narrow">
    <div class="section-head"><span class="eyebrow">FAQ</span><h2>L1R5, ELR2B2 and JAE: Common Questions</h2></div>
    <div class="faq-list">
${FAQS.map(([q, a]) => `      <details class="faq-d"><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("\n")}
    </div>
    <p style="margin-top:22px">More help: <a href="../jc-cut-off-points/">JC cut-off points</a> · <a href="../resources/sec-4-maths-practice-papers/">Free Sec 4 Maths papers</a> · <a href="../resources/sec-4-science-practice-papers/">Free Sec 4 Science papers</a> · <a href="../resources/english-practice-papers/sec-4/">Free Sec 4 English paper</a></p>
  </div></section>
<script>
(function(){
var D=${DATA},G=["A1","A2","B3","B4","C5","C6","D7","E8","F9"],tag={};D.subj.forEach(function(s){tag[s[0]]=s[1]});
var $=function(i){return document.getElementById(i)},rows=$("lcRows");
function read(){var out=[],seen={};[].forEach.call(rows.children,function(r){var s=r.children[0].value,g=+r.children[1].value;if(s&&!seen[s]){seen[s]=1;out.push({n:s,g:g,t:tag[s]})}});return out}
function lang(x){var m=/:(\\w+)/.exec(x.t);return m?m[1]:null}
function clash(set){var l={};for(var i=0;i<set.length;i++){var k=lang(set[i]);if(k){if(l[k])return true;l[k]=1}}return false}
function isH(x){return x.t=="H"||x.t=="HR"}function isMS(x){return x.t=="M"||x.t=="S"}
function l1r5(S){var best=null;var L=S.filter(function(x){return x.t=="E"||/^HM/.test(x.t)});
 L.forEach(function(l1){var rest=S.filter(function(x){return x!==l1});
  rest.filter(isH).forEach(function(r1){rest.filter(function(x){return x!==r1&&isMS(x)}).forEach(function(r2){rest.filter(function(x){return x!==r1&&x!==r2&&(isH(x)||isMS(x))}).forEach(function(r3){
   var o=rest.filter(function(x){return x!==r1&&x!==r2&&x!==r3}).sort(function(a,b){return a.g-b.g});
   for(var i=0;i<o.length;i++)for(var j=i+1;j<o.length;j++){var set=[l1,r1,r2,r3,o[i],o[j]];if(clash(set))continue;var t=set.reduce(function(a,x){return a+x.g},0);if(!best||t<best.t)best={t:t,set:set}}})})})});return best}
function elr(S,type){var g=D.groups[type],E=S.filter(function(x){return x.t=="E"})[0];if(!E)return null;var best=null,rest=S.filter(function(x){return x!==E});
 rest.filter(function(x){return g[0].indexOf(x.n)>-1}).forEach(function(r1){rest.filter(function(x){return x!==r1&&g[1].indexOf(x.n)>-1}).forEach(function(r2){
  var o=rest.filter(function(x){return x!==r1&&x!==r2}).sort(function(a,b){return a.g-b.g});for(var i=0;i<o.length;i++)for(var j=i+1;j<o.length;j++){var set=[E,r1,r2,o[i],o[j]];if(clash(set))continue;var t=set.reduce(function(a,x){return a+x.g},0);if(!best||t<best.t)best={t:t,set:set}}})});return best}
function run(){var S=read(),cca=+$("lcCCA").value,aff=+$("lcAff").value,h='';var r=l1r5(S);
 var en=S.filter(function(x){return x.t=="E"})[0],ma=S.filter(function(x){return x.t=="M"}).sort(function(a,b){return a.g-b.g})[0],mt=S.filter(function(x){return /^(MT|HM)/.test(x.t)}).sort(function(a,b){return a.g-b.g})[0],hm=S.filter(function(x){return /^HM/.test(x.t)})[0];
 var req=[];if(!en||en.g>6)req.push("English grade 1 to 6");if(!ma||ma.g>7)req.push("any Maths grade 1 to 7");if(!mt||(/^HM/.test(mt.t)?mt.g>8:mt.g>7))req.push("Mother Tongue grade 1 to 7 (Higher MT 1 to 8)");
 var lb=(en&&hm&&en.g<=6&&hm.g<=6)?2:0,bonus=Math.min(4,cca+aff+lb);
 h+='<div class="box"><h3>Junior college (L1R5)</h3>';
 if(!r){h+='<p class="lc-warn">Add English (or Higher Mother Tongue), a Humanities subject, a Maths or Science subject, and enough other subjects to make 6.</p>'}
 else{var net=r.t-bonus,ok=r.t<=20&&!req.length;
  h+='<div class="lc-big"><div><b>'+r.t+'</b><span>Gross L1R5</span></div><div><b>'+net+'</b><span>Net L1R5 ('+bonus+' bonus point'+(bonus==1?'':'s')+')</span></div></div><p class="lc-use">Uses: '+r.set.map(function(x){return x.n.replace(/ \\(.*\\)/,"")+" "+G[x.g-1]}).join(", ")+'</p>';
  if(r.t>20)h+='<p class="lc-warn">Gross L1R5 must be 20 or better for JC. You are '+(r.t-20)+' point'+(r.t-21?'s':'')+' away.</p>';
  if(req.length)h+='<p class="lc-warn">JC also needs: '+req.join("; ")+'.</p>';
  if(ok){var met=[];D.jc.forEach(function(c){[["Arts",c[1]],["Science",c[2]],["IB",c[3]]].forEach(function(k){if(k[1]!=null)met.push({n:c[0]+" ("+k[0]+")",c:k[1],d:k[1]-net})})});met.sort(function(a,b){return a.c-b.c});
   var inn=met.filter(function(m){return m.d>0}),tie=met.filter(function(m){return m.d==0}),near=met.filter(function(m){return m.d<0&&m.d>=-2});
   h+='<p>Your net L1R5 of '+net+' beat <b>'+inn.length+'</b> and equalled <b>'+tie.length+'</b> of the '+met.length+' JC course cut-offs in the ${JAE} JAE.</p><ul class="lc-l">'+inn.map(function(m){return '<li class="ok"><b>'+m.n+'</b><span>cut-off '+m.c+'</span></li>'}).join("")+tie.map(function(m){return '<li class="tie"><b>'+m.n+'</b><span>cut-off '+m.c+' (same as you)</span></li>'}).join("")+near.map(function(m){return '<li><b>'+m.n+'</b><span>cut-off '+m.c+' ('+(-m.d)+' better needed)</span></li>'}).join("")+'</ul>'}}
 h+='</div><div class="box"><h3>Polytechnic (ELR2B2)</h3><div class="lc-big">';
 ["A","B","C","D"].forEach(function(t){var e=elr(S,t);h+='<div><b>'+(e?e.t-Math.min(2,cca):'–')+'</b><span>Net ELR2B2-'+t+(e?'':' (missing subjects)')+'</span></div>'});
 h+='</div><p class="lc-use">You need a net ELR2B2 of 26 or better (28 for Nursing) and the course\\'s minimum entry requirements. Net = gross minus up to 2 CCA bonus points.</p></div>';
 if(r){var tgt=Math.max(4,r.t-3);h+='<div class="box" style="background:var(--gold-soft);border-color:#f1d98a"><h3>3 grades better = '+tgt+'</h3><p>Improving three subjects by one grade each takes your gross L1R5 to '+tgt+'. Tell us your target and we\\'ll send O-Level tutor profiles within 24 hours.</p><a class="btn btn-wa" target="_blank" rel="noopener" data-cta="l1r5-result-wa" href="https://wa.me/6593888700?text='+encodeURIComponent("Hi Tutor Trust SG, I used your L1R5 calculator. My L1R5 is about "+r.t+" and I'm aiming for "+tgt+" or better. Subjects that need help: ")+'">${WA_ICON.replace(/'/g, "\\'")}<span>Get a tutor shortlist</span></a></div>'}
 $("lcOut").innerHTML=h}
function bind(r){r.children[0].onchange=run;r.children[1].onchange=run;r.children[2].onclick=function(){r.remove();run()}}
[].forEach.call(rows.children,bind);
$("lcAdd").onclick=function(){var r=rows.children[0].cloneNode(true);r.children[0].value="";r.children[1].value="3";rows.appendChild(r);bind(r);r.children[0].focus()};
$("lcCCA").onchange=run;$("lcAff").onchange=run;run();
})();
</script>`;
    writeOut("l1r5-calculator/index.html", page({ depth: 1, nav: "resources", url,
      title: `L1R5 Calculator + ELR2B2 and JC Cut-Off Points (${NEXT} JAE) | Tutor Trust SG`,
      desc: `Free L1R5 and ELR2B2 calculator for O-Level results, with bonus points and the ${JAE} JAE cut-off points of every junior college. Instant, no sign-up.`,
      lds: [crumbLD([["Free Resources", "/resources/"], ["L1R5 Calculator", url]]),
        { "@context": "https://schema.org", "@type": "WebApplication", name: "L1R5 and ELR2B2 Calculator", url: BASE + url,
          description: "Free calculator that finds the best L1R5 and ELR2B2-A/B/C/D aggregates from O-Level grades, applies JAE bonus points and compares the net L1R5 with junior college cut-off points.",
          applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", isAccessibleForFree: true, inLanguage: "en-SG", dateModified: D.checked,
          offers: { "@type": "Offer", price: "0", priceCurrency: "SGD" }, provider: ORG, publisher: ORG,
          featureList: ["Best L1R5 combination", "ELR2B2-A, B, C and D", "JC subject requirements", "CCA, Higher Mother Tongue and affiliation bonus points", `${JAE} JAE cut-off points for every JC`] },
        { "@context": "https://schema.org", "@type": "FAQPage", url: BASE + url, mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }],
      main }), ["content/settings/jc-cut-off-points.json", "tools/build-jae.js"]);
  }

  /* ---------------------------------------------------------------- 2. JC cut-off points page */
  {
    const url = "/jc-cut-off-points/";
    const ans = `JC cut-off points are the net L1R5 of the last student admitted to each junior college course in the Joint Admissions Exercise (JAE). In the ${JAE} JAE, the hardest Science cut-offs were ${top(sci, 0)}, followed by ${list(sci.filter(x => x.v > sci[0].v && x.v <= sci[0].v + 2).map(x => `${short(x.n)}${x.ib ? " (IB)" : ""} (${x.v})`))}. The hardest Arts cut-offs were ${top(arts, 1)}. MOE publishes these ranges as a guide for the ${NEXT} JAE; actual cut-offs depend on each year's results and choices.`;
    const FAQS = [
      ["What is a JC cut-off point?", "It is the net L1R5 aggregate of the last student admitted to a junior college course (Arts, Science or IB) in the most recent JAE. Net L1R5 is the gross L1R5 minus bonus points. A lower number is harder to get into."],
      [`Which JC has the highest cut-off in ${JAE}?`, `The most competitive were ${top(sci, 0)} for Science and ${top(arts, 0)} for Arts.`],
      ["What is the minimum L1R5 for JC?", "A gross L1R5 of 20 or better, with English grade 1 to 6, any Maths grade 1 to 7 and Mother Tongue grade 1 to 7 (Higher Mother Tongue 1 to 8). Bonus points do not count towards the 20."],
      ["Why do some cut-offs show 20?", "When a course still has places after posting, MOE shows the cut-off as 20, the highest gross L1R5 a JC-eligible student can have."],
      ["What does Millennia Institute use?", `Millennia Institute runs a 3-year A-Level course and uses net L1R4 instead of L1R5. In the ${JAE} JAE its ranges were Arts ${rng(MI.arts)}, Commerce ${rng(MI.commerce)} and Science ${rng(MI.science)}.`],
      ["What changes from 2028?", "From the 2028 JAE, the JC admission criterion changes from L1R5 of 20 or better to L1R4 of 16 or better."],
    ];
    const main = `${CSS}<section class="page-hero"><div class="wrap">
    ${crumbs(1, [["Free Resources", "resources/"], ["JC Cut-Off Points"]])}
    <h1>JC Cut-Off Points ${JAE} (Net L1R5, Every Junior College)</h1>
    <p>The latest junior college cut-off points from MOE's ${NEXT} JAE course list: Arts, Science and IB for every JC, plus Millennia Institute. Check your own score with the <a href="../l1r5-calculator/" style="color:#ffd86b;font-weight:700">L1R5 calculator</a>.</p>
    <p style="font-size:.95rem"><b>2026 O-Level results:</b> due 13 to 15 January 2027 (tentative). See <a href="${"../"}resources/o-level-results-2027-jae-guide/">results day and JAE 2027: what to do next</a>.</p>
  </div></section>
  <section class="section"><div class="wrap">
    <div class="answer-box" style="margin-top:0"><h2>JC cut-off points at a glance</h2><p>${esc(ans)}</p></div>
    ${jcTable}
    <p class="cop-src">${esc(srcLine)}</p>
  </div></section>
  <section class="section white"><div class="wrap narrow">
    <h2 id="bonus-points">Bonus Points</h2>${bonusTable}
  </div></section>
  <section class="section"><div class="wrap">
    <div class="callout"><div><h3>Aiming for a JC with a lower cut-off?</h3><p>Every grade you improve takes a point off your L1R5. Tell us your current grades and target JC, and we'll send O-Level tutor profiles within 24 hours. Matching is free.</p></div>
      <div class="btn-row"><a class="btn btn-wa" href="${waLink("Hi Tutor Trust SG, I saw your JC cut-off points page. My L1R5 is about __ and I'm aiming for ____. Subjects that need help: ")}" target="_blank" rel="noopener" data-cta="jc-cop-wa">${WA_ICON}<span>Get a tutor shortlist</span></a><a class="btn btn-outline" href="../l1r5-calculator/">Try the L1R5 calculator</a></div></div>
  </div></section>
  <section class="section white" id="faq"><div class="wrap narrow">
    <div class="section-head"><span class="eyebrow">FAQ</span><h2>JC Cut-Off Points: Common Questions</h2></div>
    <div class="faq-list">
${FAQS.map(([q, a]) => `      <details class="faq-d"><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("\n")}
    </div>
  </div></section>`;
    writeOut("jc-cut-off-points/index.html", page({ depth: 1, nav: "resources", url,
      title: `JC Cut-Off Points ${JAE} (Net L1R5, All JCs) | Tutor Trust SG`,
      desc: `Latest JC cut-off points from MOE's ${NEXT} JAE list: net L1R5 ranges for Arts, Science and IB at every junior college, plus Millennia Institute and bonus points.`,
      lds: [crumbLD([["Free Resources", "/resources/"], ["JC Cut-Off Points", url]]),
        { "@context": "https://schema.org", "@type": "Dataset", name: `Singapore junior college cut-off points (${JAE} JAE net L1R5 ranges)`, url: BASE + url,
          description: `Net L1R5 ranges (first and last student admitted) for every junior college course in Singapore's ${JAE} Joint Admissions Exercise, and net L1R4 ranges for Millennia Institute.`,
          creator: ORG, publisher: ORG, dateModified: D.checked, temporalCoverage: JAE, spatialCoverage: { "@type": "Place", name: "Singapore" }, isAccessibleForFree: true, inLanguage: "en-SG" },
        { "@context": "https://schema.org", "@type": "FAQPage", url: BASE + url, mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }],
      main }), ["content/settings/jc-cut-off-points.json", "tools/build-jae.js"]);
  }
};
