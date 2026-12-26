/* Photo homework helper page (/homework-help/). The student uploads a photo of one question; netlify/functions/homework-help.mjs
   returns a step-by-step explanation with a voice for each step, played here like a short video.
   Pilot: the page is noindex and not linked until the pilot video has been checked. Set LIVE = true to index and link it. */
module.exports = ({ OUT, BASE, esc, page, writeOut, crumbs, waLink, WA_ICON }) => {
  const fs = require("fs"), path = require("path");
  const LIVE = false;
  const wa = waLink("Hi Tutor Trust SG, I'm stuck on a homework question. I'll send a photo.\nLevel and subject: ");
  const main = `<style>
.hw{max-width:860px;margin:0 auto}.hw-drop{display:flex;flex-direction:column;align-items:center;gap:12px;background:#fff;border:2px dashed var(--blue-line);border-radius:18px;padding:34px 20px;text-align:center;cursor:pointer}
.hw-drop:hover{border-color:var(--blue)}.hw-drop b{font-size:1.1rem}.hw-drop small{color:var(--muted)}.hw-drop input{display:none}
.hw-prev{max-height:220px;border-radius:10px;border:1px solid var(--line)}.hw-note{font-size:.85rem;color:var(--muted);margin:12px 0 0;text-align:center}
.hw-busy{display:flex;align-items:center;justify-content:center;gap:12px;padding:30px;color:var(--muted)}.hw-busy:before{content:"";width:22px;height:22px;border-radius:50%;border:3px solid var(--blue-line);border-top-color:var(--blue);animation:hwspin 1s linear infinite}@keyframes hwspin{to{transform:rotate(360deg)}}
.hw-msg{background:#fff6d6;border-radius:14px;padding:16px 18px;margin:16px 0}
.hw-video{position:relative;aspect-ratio:16/9;background:#fbfcf8;border:10px solid #2b3a2f;border-radius:16px;box-shadow:var(--shadow-lg);overflow:hidden;display:flex;flex-direction:column}
.hw-top{display:flex;justify-content:space-between;gap:10px;padding:12px 18px 0;font-size:.8rem;color:var(--muted);font-weight:700;letter-spacing:.04em;text-transform:uppercase}
.hw-board{flex:1;display:flex;flex-direction:column;justify-content:center;gap:10px;padding:8px 28px}.hw-board h3{margin:0 0 4px;color:var(--blue);font-size:clamp(1rem,2.6vw,1.45rem)}
.hw-board p{margin:0;font-family:"Comic Sans MS","Chalkboard SE","Segoe Print",cursive;font-size:clamp(.95rem,2.4vw,1.35rem);color:#1d2b53;opacity:0;transform:translateY(6px);transition:opacity .5s,transform .5s}.hw-board p.on{opacity:1;transform:none}
.hw-cap{background:rgba(18,26,51,.86);color:#fff;font-size:clamp(.82rem,2vw,1rem);line-height:1.45;padding:10px 16px;min-height:3.2em}
.hw-ctl{display:flex;align-items:center;gap:12px;margin:12px 0 0}.hw-ctl button{font:inherit;font-weight:700;border:0;border-radius:999px;background:var(--blue);color:#fff;padding:10px 18px;cursor:pointer}
.hw-bar{flex:1;height:6px;background:var(--line);border-radius:6px;overflow:hidden}.hw-bar i{display:block;height:100%;width:0;background:var(--gold);transition:width .3s}
.hw-ans{background:#fff;border:1px solid var(--line);border-radius:14px;padding:16px 18px;margin:16px 0 0}.hw-ans b{color:var(--blue)}
</style>
<section class="page-hero"><div class="wrap">
  ${crumbs(1, [["Free Resources", "resources/"], ["Homework helper"]])}
  <h1>Stuck on a question? Snap a photo</h1>
  <p>Upload one homework question and get a short, step-by-step video explanation, following the MOE syllabus.</p>
</div></section>
<section class="section"><div class="wrap"><div class="hw">
  <label class="hw-drop" id="hwDrop"><input type="file" id="hwFile" accept="image/*" capture="environment">
    <b>Take or upload a photo of one question</b><small>Primary, Secondary and JC · Maths, Science, English and Chinese</small>
    <img class="hw-prev" id="hwPrev" alt="Your question" hidden>
    <span class="btn btn-gold" id="hwGo">Choose photo</span></label>
  <p class="hw-note">3 free explanations a day. Your photo is only used to make the explanation and is not stored. Students: please check with a parent first. AI can make mistakes, so check the steps with your teacher or tutor.</p>
  <div id="hwOut"></div>
  <div class="callout" style="margin-top:30px"><div><h3>Want a tutor to explain it in person?</h3><p>Send the photo on WhatsApp and we'll match your child with a vetted tutor, with $0 agency fee.</p></div><a class="btn btn-wa" href="${wa}" target="_blank" rel="noopener" data-cta="hw-wa">${WA_ICON}<span>WhatsApp us</span></a></div>
</div></div></section>
<script>(function(){
var f=document.getElementById('hwFile'),prev=document.getElementById('hwPrev'),out=document.getElementById('hwOut'),go=document.getElementById('hwGo');
var WA=${JSON.stringify(wa)};
var MSG={not_ready:'The video helper opens soon. For now, <a href="'+WA+'" target="_blank" rel="noopener">WhatsApp us the photo</a> and a tutor will explain it.',
 limit_visitor:'You have used today\\'s 3 free explanations. Come back tomorrow, or <a href="'+WA+'" target="_blank" rel="noopener">WhatsApp us the photo</a>.',
 limit_site:'Today\\'s free explanations are used up. Please try again tomorrow, or <a href="'+WA+'" target="_blank" rel="noopener">WhatsApp us the photo</a>.',
 not_question:'We could not find a school question in that photo. Please take a clear photo of one question.',
 bad_image:'That photo could not be read. Please try a JPG or PNG photo.',ai_failed:'Sorry, something went wrong. Please try again in a minute.'};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function shrink(file,cb){var img=new Image(),u=URL.createObjectURL(file);img.onload=function(){var k=Math.min(1,1600/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);cb(c.toDataURL('image/jpeg',0.85))};img.onerror=function(){cb('')};img.src=u}
f.addEventListener('change',function(){var file=f.files[0];if(!file)return;shrink(file,function(data){if(!data){out.innerHTML='<p class="hw-msg">'+MSG.bad_image+'</p>';return}
 prev.src=data;prev.hidden=false;go.textContent='Choose another photo';out.innerHTML='<div class="hw-busy">Reading your question and preparing the explanation (about 20 seconds)…</div>';
 fetch('/api/homework-help',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({image:data})}).then(function(r){return r.json().catch(function(){return{error:'ai_failed'}})}).then(show).catch(function(){show({error:'ai_failed'})});
 window.gtag&&gtag('event','homework_upload')})});
function show(d){if(d.error){out.innerHTML='<p class="hw-msg">'+(d.error==='unclear'&&d.say?esc(d.say):(MSG[d.error]||MSG.ai_failed))+'</p>';return}
 out.innerHTML='<div class="hw-video" aria-live="polite"><div class="hw-top"><span>'+esc([d.level,d.subject].filter(Boolean).join(' · '))+'</span><span>'+esc(d.topic||'')+'</span></div><div class="hw-board" id="hwB"></div><div class="hw-cap" id="hwC">Press play to start.</div></div>'+
  '<div class="hw-ctl"><button type="button" id="hwP">▶ Play</button><div class="hw-bar"><i id="hwBar"></i></div><span id="hwN" style="font-weight:700;color:var(--muted)"></span></div>'+
  '<div class="hw-ans"><p style="margin:0 0 6px"><b>Question:</b> '+esc(d.question)+'</p><p style="margin:0 0 6px"><b>Answer:</b> '+esc(d.answer)+'</p>'+(d.tip?'<p style="margin:0"><b>Exam tip:</b> '+esc(d.tip)+'</p>':'')+'</div>';
 var S=d.steps,i=-1,a=null,t=null,playing=false,B=document.getElementById('hwB'),C=document.getElementById('hwC'),P=document.getElementById('hwP'),bar=document.getElementById('hwBar'),N=document.getElementById('hwN');
 function draw(k){var s=S[k];B.innerHTML='<h3>'+esc(s.title)+'</h3>'+s.show.map(function(l){return '<p>'+esc(l)+'</p>'}).join('');C.textContent=s.say;N.textContent=(k+1)+' / '+S.length;bar.style.width=((k+1)/S.length*100)+'%';
  [].forEach.call(B.querySelectorAll('p'),function(p,j){setTimeout(function(){p.classList.add('on')},300+j*900)})}
 function next(){clearTimeout(t);i++;if(i>=S.length){playing=false;P.textContent='↺ Replay';i=-1;return}draw(i);
  if(S[i].audio){a=new Audio(S[i].audio);a.onended=function(){t=setTimeout(next,500)};a.play().catch(function(){t=setTimeout(next,S[i].say.length*70)})}else{t=setTimeout(next,Math.max(2500,S[i].say.length*70))}}
 P.onclick=function(){if(playing){playing=false;a&&a.pause();clearTimeout(t);P.textContent='▶ Play';return}playing=true;P.textContent='❚❚ Pause';if(a&&i>=0&&!a.ended){a.play()}else{next()}};
 draw(0);i=-1}
})();</script>`;
  const html = page({ depth: 1, nav: "resources", url: "/homework-help/", noindex: !LIVE,
    title: "Homework Helper: Snap a Question, Get a Video Explanation | Tutor Trust SG",
    desc: "Upload a photo of one homework question and get a step-by-step video explanation that follows the Singapore MOE syllabus. 3 free a day.",
    main });
  if (LIVE) writeOut("homework-help/index.html", html, ["tools/build-homework.js"]);
  else { fs.mkdirSync(path.join(OUT, "homework-help"), { recursive: true }); fs.writeFileSync(path.join(OUT, "homework-help/index.html"), html); }   // pilot: not in the sitemap
  return { LIVE };
};
