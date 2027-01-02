/* PSLE score calculator + secondary school cut-off finder (/psle-score-calculator/) and the full cut-off table
   (/secondary-school-cut-off-points/). Data: content/settings/cut-off-points.json, copied from MOE SchoolFinder's
   "PSLE score range" and checked school by school against two other published copies before it went in.
   Each range is [first score, HCL mark, last score (= cut-off point), HCL mark]; HCL marks D/M/P only appear for SAP schools.
   To update after the next S1 posting: replace the JSON (same shape), change `source`, `checked` and `applies`, rebuild. */
module.exports = ({ ROOT, BASE, esc, page, writeOut, crumbs, crumbLD, waLink, WA_ICON, ORG }) => {
  const fs = require("fs"), path = require("path");
  const D = JSON.parse(fs.readFileSync(path.join(ROOT, "content/settings/cut-off-points.json"), "utf8"));
  const S = D.schools;
  const SLUG = n => n.toLowerCase().replace(/['’.]/g, "").replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const YEAR = (D.source.match(/range of (\d{4})/) || [, "2026"])[1];          // MOE's label, e.g. "2026"
  const INTAKE = (D.applies.match(/\d{4}/) || [, "2027"])[0];                  // Sec 1 year these figures are the latest for
  const cop = r => r ? r[2] + (r[3] || "") : "–";
  const rngTxt = r => r ? `${r[0]}${r[1] ? "(" + r[1] + ")" : ""} to ${r[2]}${r[3] ? "(" + r[3] + ")" : ""}` : "–";
  const short = n => n.replace(/ \(Secondary\)$/, "").replace(/ Secondary School$/, " Sec");
  const byPG3 = S.filter(s => s.pg3).sort((a, b) => a.pg3[2] - b.pg3[2] || a.name.localeCompare(b.name));
  const byIP = S.filter(s => s.ip).sort((a, b) => a.ip[2] - b.ip[2] || a.name.localeCompare(b.name));
  const n = { all: S.length, ip: byIP.length, pg3: byPG3.length, pg2: S.filter(s => s.pg2).length, pg1: S.filter(s => s.pg1).length, aff: S.filter(s => s.aff).length };
  const band = (lo, hi) => byPG3.filter(s => s.pg3[2] >= lo && s.pg3[2] <= hi).length;
  const list = arr => arr.length > 1 ? arr.slice(0, -1).join(", ") + " and " + arr[arr.length - 1] : arr[0];
  const topIP = byIP.filter(s => s.ip[2] <= byIP[0].ip[2] + 1).map(s => `${short(s.name)} (${cop(s.ip)})`);
  const topPG3 = byPG3.filter(s => s.pg3[2] <= byPG3[0].pg3[2]).map(s => short(s.name));
  const srcLine = `Source: MOE SchoolFinder, PSLE score range of ${YEAR} (the ${YEAR} Secondary 1 posting), published on 18 December ${YEAR}. Checked by Tutor Trust SG on ${new Date(D.checked).toLocaleDateString("en-SG", { day: "numeric", month: "long", year: "numeric" })}.`;
  const LEAD = (txt, cta, label = "Get a tutor shortlist on WhatsApp") => `<a class="btn btn-wa" href="${waLink(txt)}" target="_blank" rel="noopener" data-cta="${cta}">${WA_ICON}<span>${label}</span></a>`;
  const data = JSON.stringify(S.map(s => [s.name, s.zone || "", s.nature[0], s.sap ? 1 : 0, s.ip, s.pg3, s.pg2, s.pg1, s.aff ? [s.aff.pg3, s.aff.pg2, s.aff.pg1] : null, s.affIP])).replace(/</g, "\\u003c");

  const CSS = `<style>
.alc{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.35fr);gap:26px;align-items:start}
.alc-form{background:var(--blue-deep);color:#fff;border-radius:var(--radius);padding:22px;box-shadow:var(--shadow-lg);position:sticky;top:90px}
.alc-form h2{color:#fff;font-size:1.3rem;margin:4px 0 14px}.alc-form label{display:block;font-weight:700;font-size:.92rem;margin:0 0 4px}
.alc-subj{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:8px;align-items:center;margin-bottom:10px}
.alc-subj select{padding:9px 10px;border-radius:10px;border:0;font:inherit;font-weight:700;min-width:92px}
.alc-subj .fnd{font-size:.8rem;font-weight:600;display:flex;gap:4px;align-items:center;white-space:nowrap;color:#dbe4fa}
.alc-row{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:6px}.alc-row select{width:100%;padding:9px 10px;border-radius:10px;border:0;font:inherit}
.alc-form small{display:block;color:#c7d3f2;font-size:.8rem;margin-top:3px;font-weight:500}
.alc-score{display:flex;align-items:baseline;gap:12px;background:rgba(255,255,255,.1);border-radius:14px;padding:12px 14px;margin:14px 0 4px}
.alc-score b{font-size:2.4rem;line-height:1;color:var(--gold)}.alc-score span{font-weight:600}
.alc-mk{margin-top:12px;font-size:.88rem}.alc-mk summary{cursor:pointer;font-weight:700;color:#ffd86b}.alc-mk table{width:100%;border-collapse:collapse;margin-top:6px}.alc-mk td,.alc-mk th{border:1px solid rgba(255,255,255,.2);padding:4px 8px;text-align:center}
.alc-out .pg{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:18px 20px;box-shadow:var(--shadow);margin-bottom:16px}
.alc-out .pg h3{margin:0 0 6px;font-size:1.15rem}.alc-out .pg p{margin:0 0 6px}
.alc-filt{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}.alc-filt select,.alc-filt input{padding:8px 10px;border:1px solid var(--line);border-radius:10px;font:inherit;background:#fff}
.alc-b{margin:12px 0 4px;font-weight:800;display:flex;align-items:center;gap:8px}.alc-b i{display:inline-block;width:10px;height:10px;border-radius:50%}
.alc-l{list-style:none;margin:0;padding:0;display:grid;gap:6px}.alc-l li{display:flex;justify-content:space-between;gap:10px;padding:8px 12px;border:1px solid var(--line);border-radius:10px;background:#fbfcfe;font-size:.95rem}
.alc-l li span{color:var(--muted);white-space:nowrap;font-size:.88rem}.alc-l .tg{font-size:.72rem;font-weight:800;color:var(--blue);background:var(--blue-soft);border-radius:99px;padding:1px 7px;margin-left:6px}
.alc-more{background:var(--gold-soft);border:1px solid #f1d98a;border-radius:var(--radius);padding:18px 20px;margin:0 0 16px}.alc-more h3{margin:0 0 6px}
.alc-empty{color:var(--muted);font-size:.95rem}
.cop-t{width:100%;border-collapse:collapse;background:#fff;font-size:.93rem}.cop-t th,.cop-t td{padding:8px 10px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
.cop-t thead th{position:sticky;top:0;background:var(--blue-soft);font-size:.85rem;cursor:pointer;white-space:nowrap}.cop-t td.c{text-align:center;white-space:nowrap}.cop-t td small{display:block;color:var(--muted);font-size:.78rem}
.cop-wrap{overflow:auto;max-height:78vh;border:1px solid var(--line);border-radius:var(--radius-sm)}
.cop-bands{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:18px 0}.cop-bands div{background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px;text-align:center}.cop-bands b{display:block;font-size:1.6rem;color:var(--blue)}
.cop-src{font-size:.88rem;color:var(--muted);margin-top:10px}
.al-t{border-collapse:collapse;background:#fff;width:100%;max-width:640px}.al-t td,.al-t th{border:1px solid var(--line);padding:8px 12px;text-align:center}.al-t th{background:var(--blue-soft)}
@media(max-width:900px){.alc{grid-template-columns:1fr}.alc-form{position:static}.cop-bands{grid-template-columns:repeat(2,1fr)}}
@media(max-width:640px){.alc-subj select{min-width:78px}.alc-l li{flex-direction:column;gap:2px}.cop-t{font-size:.85rem}.cop-t th,.cop-t td{padding:7px 6px}.alc-filt>*{flex:1 1 45%}}
</style>`;

  const AL = [["1", "90 and above"], ["2", "85 to 89"], ["3", "80 to 84"], ["4", "75 to 79"], ["5", "65 to 74"], ["6", "45 to 64"], ["7", "20 to 44"], ["8", "Below 20"]];
  const PG = [["4 to 20", "Posting Group 3", "G3"], ["21 to 22", "Posting Group 2 or 3 (you choose)", "G2 or G3"], ["23 to 24", "Posting Group 2", "G2"], ["25", "Posting Group 1 or 2 (you choose)", "G1 or G2"], ["26 to 30, with AL7 or better in both English and Maths", "Posting Group 1", "G1"]];
  const alTable = `<table class="al-t"><caption class="sr-only">PSLE Achievement Levels and mark ranges</caption><thead><tr><th scope="col">Achievement Level (AL)</th><th scope="col">Exam mark (Standard subject)</th></tr></thead><tbody>${AL.map(([a, r]) => `<tr><td>AL${a}</td><td>${r}</td></tr>`).join("")}</tbody></table>
  <p style="margin-top:10px">Foundation subjects are graded A, B or C and count as AL6 (A, 75 to 100), AL7 (B, 30 to 74) and AL8 (C, below 30).</p>`;
  const pgTable = `<table class="al-t"><caption class="sr-only">PSLE score and Posting Group</caption><thead><tr><th scope="col">PSLE score</th><th scope="col">Posting Group</th><th scope="col">Most subjects at the start of Sec 1</th></tr></thead><tbody>${PG.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table>
  <p style="margin-top:10px">Students who do not qualify for any Posting Group can repeat the PSLE, or join NorthLight School or Assumption Pathway School with their principal's endorsement.</p>`;

  /* ---------------------------------------------------------------- 1. Calculator page */
  {
    const url = "/psle-score-calculator/";
    const ans = `Your child's PSLE score is the sum of the Achievement Levels (AL1 to AL8) in English, Mother Tongue, Maths and Science, so it runs from 4 (best) to 32. A score of 4 to 20 is Posting Group 3, 21 to 22 can choose Posting Group 2 or 3, 23 to 24 is Posting Group 2, 25 can choose Posting Group 1 or 2, and 26 to 30 with AL7 or better in English and Maths is Posting Group 1. Pick the four ALs below to see the score, the Posting Group, and which of the ${n.all} secondary schools your child's score met in the ${YEAR} Secondary 1 posting.`;
    const FAQS = [
      ["How is the PSLE score calculated?", "Each of the four PSLE subjects (English, Mother Tongue, Maths and Science) gets an Achievement Level from AL1 (90 marks and above) to AL8 (below 20). The PSLE score is the four ALs added together, from 4 (best) to 32. For example, AL2 + AL3 + AL2 + AL3 = 10."],
      ["What PSLE score do I need for Posting Group 3?", "A PSLE score of 4 to 20 places your child in Posting Group 3 (most subjects at G3). A score of 21 or 22 can choose Posting Group 3 or 2."],
      ["Which secondary schools can my child get into with a PSLE score of 20?", `In the ${YEAR} posting, a score of 20 met the Posting Group 3 cut-off of ${byPG3.filter(s => s.pg3[2] >= 20).length} schools (cut-off 20 or higher), and ${byPG3.filter(s => s.pg3[2] > 20).length} of them had a cut-off worse than 20. Use the calculator for the full list, sorted by how safe each choice is.`],
      ["Which schools have the hardest cut-off points?", `In the ${YEAR} posting, the hardest Integrated Programme cut-offs were ${list(topIP)}. The hardest Posting Group 3 cut-off was ${byPG3[0].pg3[2]} at ${list(topPG3)}.`],
      ["What do (D), (M) and (P) after a cut-off point mean?", "They appear only for SAP schools and are Higher Chinese grades: Distinction, Merit and Pass. Students with the same PSLE score are ranked by their Higher Chinese grade before the other tie-breakers. A cut-off of 9(M) means the last student admitted scored 9 with at least a Merit in Higher Chinese; a student with 9 and no Higher Chinese Merit would not have been admitted."],
      ["Is my child safe if their score is the same as the cut-off point?", "Not always. The cut-off is the score of the last student admitted, so other students with the same score may have missed out. Ties are broken by citizenship, then the order of school choices, then computerised balloting. MOE advises including 2 to 3 schools where your child's score is better than the cut-off."],
      ["Do cut-off points change every year?", "Yes. They depend on that year's PSLE results and school choices, and usually move by about 1 point. Treat last year's cut-off as a guide, not a guarantee."],
      ["Does affiliation help with secondary school posting?", "Yes, if the affiliated secondary school is your first choice. Affiliated students get priority, which is why affiliated cut-offs are often much less demanding. It does not guarantee a place."],
      ["How can my child improve their PSLE score?", "Each AL is a band of marks, so moving a subject up one AL (for example from 72 to 75 marks, AL5 to AL4) lowers the PSLE score by 1. Focus on the subject closest to the next band and on the question types that lose the most marks. Tutor Trust SG can match you with a P5 or P6 tutor for free."],
    ];
    const main = `${CSS}<section class="page-hero"><div class="wrap">
    ${crumbs(1, [["Free Resources", "resources/"], ["PSLE Score Calculator"]])}
    <h1>PSLE Score Calculator and Secondary School Cut-Off Finder</h1>
    <p>Pick your child's 4 Achievement Levels to see the PSLE score, Posting Group and every secondary school the score met in the ${YEAR} posting (latest MOE cut-offs, for Sec 1 in ${INTAKE}). Free, no sign-up.</p>
  </div></section>
  <section class="section"><div class="wrap">
    <div class="alc" id="calculator">
      <form class="alc-form" id="alcForm" onsubmit="return false">
        <span class="eyebrow">Step 1</span><h2>Your child's PSLE results</h2>
        ${["English", "Mother Tongue", "Maths", "Science"].map((s, i) => `<div class="alc-subj"><label for="al${i}">${s}</label><select id="al${i}" data-i="${i}">${[1, 2, 3, 4, 5, 6, 7, 8].map(a => `<option value="${a}"${a === 3 ? " selected" : ""}>AL${a}</option>`).join("")}</select><span class="fnd"><input type="checkbox" id="fd${i}" data-i="${i}"><label for="fd${i}" style="display:inline;margin:0;font-weight:600">Foundation</label></span></div>`).join("")}
        <div class="alc-score" aria-live="polite"><b id="alcScore">12</b><span id="alcPG">Posting Group 3</span></div>
        <span class="eyebrow" style="display:block;margin-top:14px">Step 2 (optional)</span>
        <div class="alc-row"><div><label for="alcHCL">Higher Chinese</label><select id="alcHCL"><option value="">Not taken / no pass</option><option value="P">Pass</option><option value="M">Merit</option><option value="D">Distinction</option></select><small>Only used for SAP schools.</small></div>
        <div><label for="alcAff">Affiliated to</label><select id="alcAff"><option value="">None</option>${S.filter(s => s.aff || s.affIP).map(s => `<option>${esc(s.name)}</option>`).join("")}</select><small>Must be your 1st choice.</small></div></div>
        <details class="alc-mk"><summary>Only have exam marks? Convert to ALs</summary><table><tr><th>AL</th><th>Marks</th></tr>${AL.map(([a, r]) => `<tr><td>AL${a}</td><td>${r}</td></tr>`).join("")}</table><p style="margin:6px 0 0">Foundation: A = AL6, B = AL7, C = AL8. Tick "Foundation" and pick AL6, AL7 or AL8.</p></details>
      </form>
      <div class="alc-out" id="alcOut" aria-live="polite"><noscript><p>Turn on JavaScript to use the calculator. The full list of cut-off points is on the <a href="../secondary-school-cut-off-points/">secondary school cut-off points</a> page.</p></noscript></div>
    </div>
    <div class="answer-box"><h2>How the PSLE score works</h2><p>${esc(ans)}</p></div>
    <p class="cop-src">${esc(srcLine)} Cut-off points change every year, usually by about 1 point, so use them as a guide. <a href="../secondary-school-cut-off-points/">See all ${n.all} schools' cut-off points in one table →</a></p>
  </div></section>
  <section class="section white"><div class="wrap narrow">
    <div class="section-head"><span class="eyebrow">How it works</span><h2 id="al-marks">PSLE Achievement Levels and Marks</h2></div>
    ${alTable}
    <h2 id="posting-groups" style="margin-top:34px">PSLE Score and Posting Groups</h2>
    ${pgTable}
    <h2 id="read-cut-off" style="margin-top:34px">How to Read a Cut-Off Point</h2>
    <p>MOE shows each school's PSLE score range from the latest posting: the score of the first and the last student admitted through each Posting Group. The last student's score is the <b>cut-off point (COP)</b>. A lower number is harder to get into.</p>
    <ul><li><b>Better than the cut-off:</b> your child's score would have got in.</li><li><b>Same as the cut-off:</b> possible, but ties are broken by citizenship, then choice order, then computerised balloting.</li><li><b>Worse than the cut-off:</b> would not have got in last year, though cut-offs move by about 1 point a year.</li></ul>
    <p>MOE advises using all 6 choices with a range of cut-offs, and including 2 to 3 schools where your child's score is better than the cut-off.</p>
  </div></section>
  <section class="section"><div class="wrap">
    <div class="callout"><div><h3>Still in P5 or P6? Every AL counts.</h3><p>Moving one subject up by one AL lowers the PSLE score by 1 point, and each point opens more schools. Tell us your child's current results and target schools and we'll send P5/P6 tutor profiles, usually within 24 hours. Matching is free.</p></div>
      <div class="btn-row">${LEAD("Hi Tutor Trust SG, I used your PSLE score calculator. My child is in P__ and is aiming for a PSLE score of __. Subjects that need help: ", "al-calc-callout-wa")}<a class="btn btn-outline" href="../contact/">Request a tutor</a></div></div>
  </div></section>
  <section class="section white" id="faq"><div class="wrap narrow">
    <div class="section-head"><span class="eyebrow">FAQ</span><h2>PSLE Score and Cut-Off Points: Common Questions</h2></div>
    <div class="faq-list">
${FAQS.map(([q, a]) => `      <details class="faq-d"><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("\n")}
    </div>
    <p style="margin-top:22px">More help: <a href="../resources/psle-scoring-achievement-levels-explained/">PSLE scoring explained</a> · <a href="../resources/secondary-1-posting-explained/">Secondary 1 posting explained</a> · <a href="../resources/how-to-appeal-secondary-school-posting/">How to appeal a posting</a> · <a href="../resources/psle-practice-papers/">Free PSLE practice papers</a></p>
  </div></section>
<script>
(function(){
var S=${data},$=function(i){return document.getElementById(i)},H={"":0,P:1,M:2,D:3};
function score(){var t=0,al=[];for(var i=0;i<4;i++){var v=+$("al"+i).value;al.push(v);t+=v}return {t:t,al:al}}
function groups(t,al){if(t<=20)return[3];if(t<=22)return[3,2];if(t<=24)return[2];if(t==25)return[2,1];if(t<=30&&al[0]<=7&&al[2]<=7)return[1];return[]}
function meets(t,h,r){if(!r)return null;var c=r[2];if(t<c)return c-t;if(t>c)return c-t;if(!r[3])return 0;return H[h]>=H[r[3]]?0:-0.5}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;","\\"":"&quot;"}[c]})}
function rtx(r){return r?r[2]+(r[3]?"("+r[3]+")":""):"–"}
var Z="",N="",SAP=0;
function list(t,h,aff,key,idx){var out={safe:[],fit:[],tie:[],reach:[]},n=0;S.forEach(function(s){if(Z&&s[1]!==Z&&s[1]!=="")return;if(N&&s[2]!==N)return;if(SAP&&!s[3])return;
 var r=s[idx],isAff=aff===s[0],ar=null;if(isAff&&s[8]){ar=key=="ip"?s[9]:s[8][idx==5?0:idx==6?1:2]}if(isAff&&key=="ip"&&s[9])ar=s[9];
 var use=ar||r;if(!use)return;var m=meets(t,h,use);var it='<li><b>'+esc(s[0])+(s[3]?'<i class="tg">SAP</i>':'')+(ar?'<i class="tg">affiliated</i>':'')+'</b><span>cut-off '+rtx(use)+'</span></li>';n++;
 if(m>=2)out.safe.push([use[2],it]);else if(m==1)out.fit.push([use[2],it]);else if(m==0)out.tie.push([use[2],it]);else if(m>=-2)out.reach.push([use[2],it])});
 for(var k in out)out[k].sort(function(a,b){return a[0]-b[0]});return out}
function block(title,cls,arr,note){if(!arr.length)return"";return '<div class="alc-b"><i style="background:'+cls+'"></i>'+title+' ('+arr.length+')</div>'+(note?'<p class="alc-empty" style="margin:0 0 6px">'+note+'</p>':'')+'<ul class="alc-l">'+arr.map(function(x){return x[1]}).join("")+'</ul>'}
function pgBlock(t,h,aff,g){var key="pg"+g,idx={3:5,2:6,1:7}[g],L=list(t,h,aff,key,idx);var cnt=L.safe.length+L.fit.length+L.tie.length;
 return '<div class="pg"><h3>Posting Group '+g+' schools</h3><p>A score of '+t+' met or beat the Posting Group '+g+' cut-off of <b>'+cnt+'</b> school'+(cnt==1?'':'s')+' in the ${YEAR} posting'+(Z||N||SAP?' (with your filters)':'')+'.</p>'+
 block("Safer choices: 2 or more points better","#15803d",L.safe)+block("Good fit: 1 point better","#65a30d",L.fit)+block("At the cut-off: depends on tie-breakers","#f2b705",L.tie,"Same score as the last student admitted. Ties go by citizenship, choice order, then ballot.")+block("Reach: 1 to 2 points worse","#be123c",L.reach,"Did not make it last year. Possible only if the cut-off moves.")+(cnt+L.reach.length?"":'<p class="alc-empty">No schools match these filters.</p>')+'</div>'}
function ipBlock(t,h,aff){var L=list(t,h,aff,"ip",4),all=L.safe.concat(L.fit,L.tie,L.reach);if(!all.length)return"";return '<div class="pg"><h3>Integrated Programme (IP) schools</h3><p>IP schools take students through Posting Group 3. These IP cut-offs were met or nearly met by a score of '+t+'.</p>'+
 block("Safer choices","#15803d",L.safe)+block("Good fit","#65a30d",L.fit)+block("At the cut-off","#f2b705",L.tie)+block("Reach","#be123c",L.reach)+'</div>'}
function countMet(t,h,aff,gs){var c=0;S.forEach(function(s){var ok=false;gs.forEach(function(g){var r=s[{3:5,2:6,1:7}[g]];if(aff===s[0]&&s[8])r=s[8][{3:0,2:1,1:2}[g]]||r;var m=meets(t,h,r);if(m!==null&&m>=0)ok=true});if(ok)c++});return c}
function run(){var sc=score(),t=sc.t,al=sc.al,h=$("alcHCL").value,aff=$("alcAff").value,g=groups(t,al);$("alcScore").textContent=t;
 $("alcPG").textContent=g.length?("Posting Group "+g.join(" or ")+(g.length>1?" (you choose)":"")):"Not eligible for a Posting Group";
 var html='<div class="alc-filt"><select id="fZ" aria-label="Zone"><option value="">All zones</option><option>North</option><option>South</option><option>East</option><option>West</option></select><select id="fN" aria-label="School type"><option value="">Boys, girls and co-ed</option><option value="C">Co-ed only</option><option value="B">Boys only</option><option value="G">Girls only</option></select><label style="display:flex;align-items:center;gap:6px;font-weight:600"><input type="checkbox" id="fS"'+(SAP?' checked':'')+'> SAP schools only</label></div>';
 if(!g.length){html+='<div class="pg"><h3>Not eligible for a Posting Group</h3><p>'+(t>30?"A PSLE score above 30":"A score of 26 to 30 needs AL7 or better in both English and Maths")+' to be posted to secondary school. Students can repeat the PSLE, or join NorthLight School or Assumption Pathway School with their principal\\'s endorsement.</p></div>'}
 else{if(g.indexOf(3)>-1&&t<=12)html+=ipBlock(t,h,aff);g.forEach(function(x){html+=pgBlock(t,h,aff,x)})}
 if(g.length&&t>4){var nt=Math.max(4,t-2),now=countMet(t,h,aff,g),then=countMet(nt,h,aff,groups(nt,[Math.max(1,al[0]-1),al[1],Math.max(1,al[2]-1),al[3]]));
  if(then>now)html+='<div class="alc-more"><h3>2 points better opens '+(then-now)+' more school'+(then-now==1?'':'s')+'</h3><p>At a PSLE score of '+nt+', '+then+' schools\\' cut-offs would have been met, compared with '+now+' now. That is one AL better in two subjects.</p><p><a class="btn btn-wa" target="_blank" rel="noopener" data-cta="al-calc-result-wa" href="https://wa.me/6593888700?text='+encodeURIComponent("Hi Tutor Trust SG, I used your PSLE score calculator. My child's expected PSLE score is "+t+" and we're aiming for "+nt+" or better. Subjects that need help: ")+'">${WA_ICON.replace(/'/g, "\\'")}<span>Get a P5/P6 tutor shortlist</span></a></p></div>'}
 $("alcOut").innerHTML=html;$("fZ").value=Z;$("fN").value=N;
 $("fZ").onchange=function(){Z=this.value;run()};$("fN").onchange=function(){N=this.value;run()};$("fS").onchange=function(){SAP=this.checked?1:0;run()};
 try{history.replaceState(null,"","#"+al.join("-"))}catch(e){}}
for(var i=0;i<4;i++){$("al"+i).onchange=run;$("fd"+i).onchange=function(){var s=$("al"+this.dataset.i);if(this.checked&&+s.value<6)s.value=6;[].forEach.call(s.options,function(o){o.disabled=this.checked&&+o.value<6}.bind(this));run()}}
$("alcHCL").onchange=run;$("alcAff").onchange=run;
var m=location.hash.match(/^#([1-8])-([1-8])-([1-8])-([1-8])$/);if(m)for(var j=0;j<4;j++)$("al"+j).value=m[j+1];
run();
})();
</script>`;
    const title = `PSLE Score Calculator and Cut-Off Point Finder (${INTAKE} Sec 1) | Tutor Trust SG`;
    const desc = `Free PSLE AL score calculator: add up your child's 4 ALs, see the Posting Group and every secondary school the score met in the ${YEAR} posting (latest MOE cut-offs).`;
    writeOut("psle-score-calculator/index.html", page({ depth: 1, nav: "resources", title, desc, url,
      lds: [crumbLD([["Free Resources", "/resources/"], ["PSLE Score Calculator", url]]),
        { "@context": "https://schema.org", "@type": "WebApplication", name: "PSLE Score Calculator and Secondary School Cut-Off Finder", url: BASE + url,
          description: `Free calculator that adds a child's four PSLE Achievement Levels, shows the Posting Group, and lists the secondary schools whose ${YEAR} cut-off points the score met, using MOE SchoolFinder data.`,
          applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", isAccessibleForFree: true, inLanguage: "en-SG", dateModified: D.checked,
          offers: { "@type": "Offer", price: "0", priceCurrency: "SGD" }, provider: ORG, publisher: ORG,
          featureList: ["PSLE score from 4 ALs", "Foundation subjects", "Posting Group 1, 2 and 3", `Cut-off points of all ${n.all} secondary schools`, "Integrated Programme schools", "Higher Chinese (SAP) and affiliation", "Filters by zone and school type"] },
        { "@context": "https://schema.org", "@type": "FAQPage", url: BASE + url, mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }],
      main }), ["content/settings/cut-off-points.json", "tools/build-cop.js"]);
  }

  /* ---------------------------------------------------------------- 2. Full table page */
  {
    const url = "/secondary-school-cut-off-points/";
    const rows = S.slice().sort((a, b) => (a.pg3 ? a.pg3[2] : 99) - (b.pg3 ? b.pg3[2] : 99) || (a.ip ? a.ip[2] : 99) - (b.ip ? b.ip[2] : 99) || a.name.localeCompare(b.name));
    const affTxt = s => s.aff ? ["pg3", "pg2", "pg1"].map(k => s.aff[k] ? `PG${k[2]} ${cop(s.aff[k])}` : "").filter(Boolean).join(" · ") + (s.affIP ? ` · IP ${cop(s.affIP)}` : "") : (s.affIP ? `IP ${cop(s.affIP)}` : "");
    const cell = r => r ? `<td class="c" data-v="${r[2]}">${cop(r)}<small>${rngTxt(r)}</small></td>` : `<td class="c" data-v="99">–</td>`;
    const tbl = `<table class="cop-t" id="copT"><caption class="sr-only">Secondary school cut-off points, PSLE score range of ${YEAR}</caption>
      <thead><tr><th scope="col" data-k="0">School</th><th scope="col" data-k="1">Zone</th><th scope="col" data-k="2">IP</th><th scope="col" data-k="3">PG3</th><th scope="col" data-k="4">PG2</th><th scope="col" data-k="5">PG1</th><th scope="col">Affiliated</th></tr></thead><tbody>
${rows.map(s => `      <tr data-z="${s.zone || ""}" data-n="${s.nature[0]}" data-s="${s.sap ? 1 : 0}"><th scope="row" style="font-weight:600"><a href="../secondary-schools/${SLUG(s.name)}/">${esc(s.name)}</a><small style="display:block;color:var(--muted);font-weight:500">${s.nature}${s.sap ? " · SAP" : ""}${s.ip ? " · IP" : ""}</small></th><td>${s.zone || "–"}</td>${cell(s.ip)}${cell(s.pg3)}${cell(s.pg2)}${cell(s.pg1)}<td style="font-size:.85rem">${affTxt(s) || "–"}</td></tr>`).join("\n")}
      </tbody></table>`;
    const ans = `These are the latest secondary school cut-off points: MOE's PSLE score ranges of ${YEAR}, from the ${YEAR} Secondary 1 posting, the latest figures for Sec 1 in ${INTAKE}. The cut-off point is the PSLE score of the last student admitted (lower is harder). The hardest Integrated Programme cut-offs were ${list(topIP)}. The hardest Posting Group 3 cut-off was ${byPG3[0].pg3[2]}, at ${list(topPG3)}. ${band(4, 10)} schools had a Posting Group 3 cut-off of 10 or better, ${band(11, 14)} were between 11 and 14, ${band(15, 18)} between 15 and 18, and ${band(19, 22)} between 19 and 22.`;
    const FAQS = [
      ["What is a secondary school cut-off point?", "It is the PSLE score of the last student admitted to a school through a Posting Group in the most recent Secondary 1 posting. MOE shows it as the second number of each school's PSLE score range on SchoolFinder. A lower cut-off is harder to get into."],
      [`Which secondary schools have the lowest cut-off points in ${YEAR}?`, `For the Integrated Programme: ${list(byIP.slice(0, 6).map(s => `${short(s.name)} (${cop(s.ip)})`))}. For Posting Group 3: ${list(byPG3.slice(0, 8).map(s => `${short(s.name)} (${cop(s.pg3)})`))}.`],
      ["How many secondary schools take each Posting Group?", `In the ${YEAR} posting, ${n.pg3} schools took Posting Group 3 students, ${n.pg2} took Posting Group 2, ${n.pg1} took Posting Group 1, and ${n.ip} schools offered the Integrated Programme. ${n.aff} schools had separate affiliated cut-offs.`],
      ["Why is a Posting Group 3 cut-off higher than 20 at some schools?", "Students with a PSLE score of 21 or 22 can choose Posting Group 3. When a school still has Posting Group 3 places after admitting everyone with a better score, its cut-off can be 21 or 22."],
      ["What does 30 mean for a Posting Group 1 cut-off?", "30 is the highest score that can be posted through Posting Group 1. A cut-off of 30 means the school admitted every eligible Posting Group 1 student who chose it, so there was no competition for places that year."],
      ["What do (D), (M) and (P) mean?", "They are Higher Chinese grades (Distinction, Merit, Pass) and appear only for SAP schools. A cut-off of 11(M) means students with a score of 11 needed at least a Merit in Higher Chinese to be admitted."],
      [`Will the cut-off points be the same for Sec 1 in ${+INTAKE + 1}?`, "No. Each year's cut-offs depend on that year's PSLE results and school choices. They usually move by about 1 point, so treat these as a guide."],
    ];
    const main = `${CSS}<section class="page-hero"><div class="wrap">
    ${crumbs(1, [["Free Resources", "resources/"], ["Secondary School Cut-Off Points"]])}
    <h1>Secondary School Cut-Off Points (${YEAR} PSLE Score Ranges, All ${n.all} Schools)</h1>
    <p>The latest MOE cut-off points for every secondary school: Integrated Programme, Posting Groups 3, 2 and 1, and affiliated cut-offs. Search, filter by zone, or check your child's score with the <a href="../psle-score-calculator/" style="color:#ffd86b;font-weight:700">PSLE score calculator</a>.</p>
  </div></section>
  <section class="section"><div class="wrap">
    <div class="answer-box" style="margin-top:0"><h2>Secondary school cut-off points at a glance</h2><p>${esc(ans)}</p></div>
    <div class="cop-bands"><div><b>${band(4, 10)}</b>PG3 cut-off 10 or better</div><div><b>${band(11, 14)}</b>PG3 cut-off 11 to 14</div><div><b>${band(15, 18)}</b>PG3 cut-off 15 to 18</div><div><b>${band(19, 22)}</b>PG3 cut-off 19 to 22</div></div>
    <div class="alc-filt"><input type="search" id="cS" placeholder="Search a school" aria-label="Search a school"><select id="cZ" aria-label="Zone"><option value="">All zones</option><option>North</option><option>South</option><option>East</option><option>West</option></select><select id="cN" aria-label="School type"><option value="">Boys, girls and co-ed</option><option value="C">Co-ed</option><option value="B">Boys</option><option value="G">Girls</option></select><label style="display:flex;align-items:center;gap:6px;font-weight:600"><input type="checkbox" id="cSAP"> SAP only</label></div>
    <div class="cop-wrap">${tbl}</div>
    <p class="cop-src">${esc(srcLine)} Each cell shows the cut-off point, with the full range (first to last student admitted) below it. – means the school did not admit students through that route. Zone is left blank for schools that only offer the Integrated Programme. Tap a column heading to sort.</p>
  </div></section>
  <section class="section white"><div class="wrap">
    <div class="callout"><div><h3>Aiming for a school with a lower cut-off?</h3><p>Moving one subject up by one AL lowers the PSLE score by 1. Tell us your child's results and target schools, and we'll send P5/P6 tutor profiles within 24 hours. Matching is free.</p></div>
      <div class="btn-row">${LEAD("Hi Tutor Trust SG, I saw your secondary school cut-off points page. My child is in P__ and is aiming for schools like ____. Subjects that need help: ", "cop-table-wa")}<a class="btn btn-outline" href="../psle-score-calculator/">Try the PSLE score calculator</a></div></div>
  </div></section>
  <section class="section"><div class="wrap narrow">
    <h2 id="posting-groups">PSLE Score and Posting Groups</h2>
    ${pgTable}
  </div></section>
  <section class="section white" id="faq"><div class="wrap narrow">
    <div class="section-head"><span class="eyebrow">FAQ</span><h2>Cut-Off Points: Common Questions</h2></div>
    <div class="faq-list">
${FAQS.map(([q, a]) => `      <details class="faq-d"><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("\n")}
    </div>
    <p style="margin-top:22px">More help: <a href="../psle-score-calculator/">PSLE score calculator</a> · <a href="../resources/secondary-1-posting-explained/">Secondary 1 posting explained</a> · <a href="../resources/how-to-appeal-secondary-school-posting/">How to appeal a posting</a> · <a href="../resources/preparing-for-secondary-1-after-posting-results/">Preparing for Sec 1</a></p>
  </div></section>
<script>
(function(){var T=document.getElementById("copT"),rows=[].slice.call(T.tBodies[0].rows),q=document.getElementById("cS"),z=document.getElementById("cZ"),nn=document.getElementById("cN"),sp=document.getElementById("cSAP");
function f(){var s=q.value.toLowerCase().trim();rows.forEach(function(r){var ok=(!s||r.cells[0].textContent.toLowerCase().indexOf(s)>-1)&&(!z.value||r.dataset.z===z.value||!r.dataset.z)&&(!nn.value||r.dataset.n===nn.value)&&(!sp.checked||r.dataset.s==="1");r.style.display=ok?"":"none"})}
[q,z,nn,sp].forEach(function(e){e.addEventListener("input",f);e.addEventListener("change",f)});
[].forEach.call(T.tHead.rows[0].cells,function(th){var k=th.dataset.k;if(k===undefined)return;var dir=1;th.addEventListener("click",function(){dir=-dir;var i=+k;rows.sort(function(a,b){var x=a.cells[i],y=b.cells[i];var vx=x.dataset.v!==undefined?+x.dataset.v:x.textContent,vy=y.dataset.v!==undefined?+y.dataset.v:y.textContent;return (vx>vy?1:vx<vy?-1:0)*-dir});rows.forEach(function(r){T.tBodies[0].appendChild(r)})})});})();
</script>`;
    const title = `Secondary School Cut-Off Points ${YEAR} (All ${n.all} Schools) | Tutor Trust SG`;
    const desc = `Latest secondary school cut-off points from the ${YEAR} S1 posting: IP, Posting Group 3, 2, 1 and affiliated PSLE score ranges for all ${n.all} schools.`;
    writeOut("secondary-school-cut-off-points/index.html", page({ depth: 1, nav: "resources", title, desc, url,
      lds: [crumbLD([["Free Resources", "/resources/"], ["Secondary School Cut-Off Points", url]]),
        { "@context": "https://schema.org", "@type": "Dataset", name: `Singapore secondary school cut-off points (PSLE score ranges of ${YEAR})`, url: BASE + url,
          description: `PSLE score ranges (first and last student admitted) for all ${n.all} Singapore secondary schools in the ${YEAR} Secondary 1 posting, by Integrated Programme, Posting Groups 3, 2 and 1, and affiliated intake.`,
          isBasedOn: "https://www.moe.gov.sg/schoolfinder", creator: ORG, publisher: ORG, dateModified: D.checked, temporalCoverage: YEAR, spatialCoverage: { "@type": "Place", name: "Singapore" },
          isAccessibleForFree: true, inLanguage: "en-SG", keywords: ["PSLE cut-off points", "secondary school COP", "S1 posting", "Posting Group 3", "Integrated Programme"],
          variableMeasured: ["PSLE score range: Integrated Programme", "PSLE score range: Posting Group 3", "PSLE score range: Posting Group 2", "PSLE score range: Posting Group 1", "Affiliated PSLE score range"] },
        { "@context": "https://schema.org", "@type": "FAQPage", url: BASE + url, mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }],
      main }), ["content/settings/cut-off-points.json", "tools/build-cop.js"]);
  }
  return { urls: ["/psle-score-calculator/", "/secondary-school-cut-off-points/"] };
};
