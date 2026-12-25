/* Tutor Trust SG video lessons: a cartoon lesson player with a talking owl teacher (Pip), animated pictures for each topic,
   a "your turn" question and a celebration. Narrated with the device's own voice. Loaded on demand by practice.js.
   Pictures for each topic live in player-viz.js (window.TTVIZ); build-practice.js joins the two files into /learn/practice/player.js. */
(function () {
  "use strict";
  var VIZ = window.TTVIZ || {};

  /* ---------------- styles ---------------- */
  var CSS = `
.tv{--ink:#1d2b53;--mu:#5a6479;--coral:#ff7a59;--sun:#ffc83d;--mint:#2fbf9b;--plum:#7c5cff;--sky:#4aa8ff;max-width:980px;margin:0 auto;font-family:"Fredoka","Baloo 2",ui-rounded,"Nunito","Segoe UI",system-ui,sans-serif}
.tv *{box-sizing:border-box}
.tv-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 10px;color:var(--ink)}
.tv-top b{font-size:1.15rem;font-weight:600}.tv-top span{color:var(--mu);font-size:.9rem}
.tv-stage{position:relative;aspect-ratio:16/10;border-radius:24px;overflow:hidden;background:linear-gradient(#a9e0ff,#e6f7ff 62%,#f4fbff);box-shadow:0 18px 40px rgba(29,43,83,.18);container-type:inline-size;user-select:none;-webkit-user-select:none}
.tv-stage:fullscreen{border-radius:0;aspect-ratio:auto;width:100vw;height:100vh}
.tv-bg{position:absolute;inset:0;width:100%;height:100%}
.tv-cl{animation:tvCloud 46s linear infinite}.tv-cl2{animation-duration:62s;animation-delay:-20s}.tv-cl3{animation-duration:54s;animation-delay:-38s}
@keyframes tvCloud{from{transform:translateX(-260px)}to{transform:translateX(1180px)}}
.tv-sunr{transform-box:fill-box;transform-origin:center;animation:tvSpin 30s linear infinite}@keyframes tvSpin{to{transform:rotate(360deg)}}
.tv-board{position:absolute;left:27%;right:2.4%;top:4%;bottom:26%;background:#fff;border-radius:22px;box-shadow:0 7px 0 rgba(29,43,83,.07),0 14px 30px rgba(29,43,83,.13);display:flex;align-items:center;justify-content:center;padding:2.2cqw 2.6cqw;overflow:hidden;color:var(--ink);transition:background .4s}
.tv-board.chalk{background:#2f5d50 radial-gradient(circle at 30% 20%,rgba(255,255,255,.08),transparent 60%);box-shadow:inset 0 0 0 8px #c98b4b,inset 0 0 0 11px #a86f37,inset 0 0 40px rgba(0,0,0,.28),0 14px 30px rgba(29,43,83,.18);color:#fff}
.tv-scene{width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;animation:tvIn .6s cubic-bezier(.2,1.25,.4,1) both}
@keyframes tvIn{from{opacity:0;transform:translateY(22px) scale(.95)}}
.tv-viz{width:100%;height:100%;display:block;overflow:visible}
.tv-pip{position:absolute;left:1%;bottom:2%;width:25%;z-index:3}
.tv-pip svg{width:100%;height:auto;display:block;overflow:visible}
.tv-q{position:absolute;left:19%;top:23%;width:6.5cqw;height:6.5cqw;border-radius:50%;background:#fff;color:var(--plum);font-weight:700;font-size:4cqw;display:grid;place-items:center;box-shadow:0 4px 12px rgba(29,43,83,.15);opacity:0;transform:scale(.3);transition:.35s cubic-bezier(.2,1.6,.4,1);z-index:4}
.tv-stage.think .tv-q{opacity:1;transform:scale(1)}
.tv-bubble{position:absolute;left:27%;right:2.4%;bottom:3%;height:19.5%;background:#fff;border-radius:20px;padding:0 2.4cqw;display:flex;align-items:center;font-size:clamp(13px,2.05cqw,21px);line-height:1.32;color:var(--ink);box-shadow:0 6px 18px rgba(29,43,83,.12);z-index:2}
.tv-bubble::before{content:"";position:absolute;left:-13px;top:50%;border:9px solid transparent;border-right:14px solid #fff;transform:translateY(-50%)}
.tv-bubble p{margin:0}.tv-bubble .w{color:#a1a9ba;transition:color .12s}.tv-bubble .w.d{color:var(--ink)}.tv-bubble .w.c{color:var(--ink);background:#ffe27a;border-radius:6px;box-shadow:0 0 0 2px #ffe27a}
.tv-poster{position:absolute;inset:0;z-index:8;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2cqw;background:rgba(18,32,78,.28);backdrop-filter:blur(2px);cursor:pointer;border:0;width:100%;font:inherit;color:#fff}
.tv-poster i{width:15cqw;height:15cqw;border-radius:50%;background:var(--sun);display:grid;place-items:center;box-shadow:0 10px 0 #e0a412,0 18px 34px rgba(0,0,0,.25);animation:tvPulse 1.6s ease-in-out infinite}
.tv-poster i svg{width:46%;height:46%;margin-left:8%}
.tv-poster b{font-size:3.6cqw;font-weight:600;text-shadow:0 2px 8px rgba(0,0,0,.3)}
@keyframes tvPulse{50%{transform:scale(1.07)}}
.tv-ctrl{display:flex;align-items:center;gap:8px;margin-top:12px;flex-wrap:wrap}
.tv-ctrl button{font:inherit;font-weight:600;border:0;border-radius:14px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px}
.tv-ib{width:46px;height:46px;background:#eaf0fb;color:#1f3c88}.tv-ib svg{width:22px;height:22px}.tv-ib:hover{background:#dbe6fb}
.tv-pp{width:56px!important;height:56px!important;border-radius:50%!important;background:var(--coral)!important;color:#fff!important;box-shadow:0 5px 0 #e05a3a}
.tv-go{margin-left:auto;padding:12px 20px;background:#1f3c88;color:#fff;font-size:1rem;box-shadow:0 4px 0 #142a66}
.tv-chap{display:flex;gap:6px;flex-wrap:wrap;margin-top:12px}
.tv-chap button{font:inherit;font-size:.86rem;font-weight:500;border:2px solid #e3e8f2;background:#fff;color:var(--mu);border-radius:99px;padding:5px 12px;cursor:pointer}
.tv-chap button.on{border-color:var(--coral);color:var(--ink);background:#fff3ef}.tv-chap button.dn{color:var(--ink);border-color:#cfe9df;background:#f1fbf7}
.tv-prog{height:8px;border-radius:9px;background:#e9eef7;margin-top:12px;overflow:hidden}.tv-prog i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--sun),var(--coral));border-radius:9px;transition:width .5s}
.tv-ttl{text-align:center}
.tv-ttl small{display:inline-block;font-size:2.1cqw;font-weight:600;color:#fff;background:var(--plum);border-radius:99px;padding:.5cqw 1.8cqw;letter-spacing:.03em}
.tv-ttl h3{margin:1.6cqw 0 0;font-size:6cqw;line-height:1.08;font-weight:700;color:var(--ink)}
.tv-ttl h3 span{display:inline-block;animation:tvLet .7s cubic-bezier(.2,1.6,.4,1) both}
@keyframes tvLet{from{opacity:0;transform:translateY(-40px) rotate(-12deg) scale(.6)}}
.tv-ttl p{margin:1.6cqw 0 0;font-size:2.4cqw;color:var(--mu)}
.tv-h{font-size:2.3cqw;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--coral);margin:0 0 1.4cqw}
.tv-card{display:flex;align-items:center;gap:1.6cqw;background:#f6f9ff;border-radius:16px;padding:1.3cqw 1.8cqw;margin:0 0 1.1cqw;font-size:2.35cqw;line-height:1.3}
.tv-card i{flex:none;width:4.4cqw;height:4.4cqw;border-radius:50%;display:grid;place-items:center;color:#fff;font-style:normal;font-weight:700;font-size:2.3cqw}
.tv-warn{display:flex;align-items:center;gap:2.4cqw}.tv-warn svg{flex:none;width:15cqw;height:15cqw;animation:tvWob 1.4s ease-in-out infinite}
@keyframes tvWob{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
.tv-chalk{font-size:2.6cqw;line-height:1.4}.tv-chalk .tv-qq{font-size:2.7cqw;margin:0 0 1.4cqw;color:#fff}.tv-chalk .fr>span:first-child{border-color:#fff}
.tv-ln{margin:0 0 .9cqw;padding-left:1.2cqw;border-left:4px solid #ffd76a;clip-path:inset(0 100% 0 0)}
.tv .tv-chalk .tv-ln.on{opacity:1;animation:tvWipe 1.2s ease var(--d,0s) forwards}@keyframes tvWipe{to{clip-path:inset(0 0 0 0)}}
.tv-ln b{color:#ffd76a;font-weight:600}
.tv-opts{display:grid;grid-template-columns:1fr 1fr;gap:1.2cqw;margin-top:1.2cqw}
.tv-opt{font:inherit;font-size:2.3cqw;line-height:1.25;text-align:left;padding:1.2cqw 1.6cqw;border-radius:16px;border:0;background:#fff;color:var(--ink);cursor:pointer;box-shadow:0 5px 0 #c9d3e6;opacity:0;transform:scale(.6);transition:transform .45s cubic-bezier(.2,1.5,.4,1),opacity .3s,background .2s}
.tv-opt.on{opacity:1;transform:none}.tv-opt:hover{background:#fff8dc}.tv-opt.ok{background:#bff0d5;box-shadow:0 5px 0 #6fd3a0;animation:tvBounce .6s}.tv-opt.no{background:#ffd9cf;box-shadow:0 5px 0 #f3a38c;animation:tvShake .45s}
.tv-opt:disabled{cursor:default}
@keyframes tvBounce{40%{transform:scale(1.08)}}@keyframes tvShake{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
.tv-skip{font:inherit;margin-top:1.4cqw;align-self:flex-start;background:none;border:2px solid rgba(255,255,255,.55);color:#fff;border-radius:99px;padding:.6cqw 1.8cqw;font-size:1.9cqw;cursor:pointer}
.tv-count{font-size:9cqw;font-weight:700;color:#ffd76a;text-align:center;animation:tvLet .6s both}
.tv-stamp{align-self:center;text-align:center;animation:tvStamp .7s cubic-bezier(.2,1.6,.4,1) both}
.tv-stamp small{display:block;font-size:2.4cqw;color:var(--mu);font-weight:600;margin-bottom:1cqw}
.tv-stamp b{display:inline-block;font-size:5.4cqw;line-height:1.15;background:var(--sun);color:var(--ink);border-radius:20px;padding:1.4cqw 3cqw;box-shadow:0 7px 0 #e0a412;transform:rotate(-3deg)}
@keyframes tvStamp{from{opacity:0;transform:scale(2.2) rotate(12deg)}}
.tv-end{text-align:center}.tv-end h3{font-size:5.4cqw;margin:1cqw 0;color:var(--ink)}.tv-end p{font-size:2.4cqw;color:var(--mu);margin:0 0 2cqw}
.tv-stars{display:flex;justify-content:center;gap:1.6cqw}.tv-stars svg{width:10cqw;height:10cqw;animation:tvStar .8s cubic-bezier(.2,1.6,.4,1) both}.tv-stars svg:nth-child(2){animation-delay:.25s;width:12cqw;height:12cqw}.tv-stars svg:nth-child(3){animation-delay:.5s}
@keyframes tvStar{from{opacity:0;transform:scale(0) rotate(-90deg)}}
.tv-endb{display:flex;gap:1.4cqw;justify-content:center;flex-wrap:wrap}
.tv-endb button{font:inherit;font-size:2.3cqw;font-weight:600;border:0;border-radius:16px;padding:1.3cqw 2.6cqw;cursor:pointer;background:#eaf0fb;color:#1f3c88}.tv-endb .p{background:var(--coral);color:#fff;box-shadow:0 5px 0 #e05a3a}
.tv-conf{position:absolute;inset:0;pointer-events:none;z-index:7;overflow:hidden}
.tv-conf i{position:absolute;top:-4%;width:1.3cqw;height:2cqw;border-radius:2px;animation:tvFall 2.6s cubic-bezier(.3,.5,.6,1) forwards}
@keyframes tvFall{to{transform:translate(var(--x),112cqw) rotate(var(--r));opacity:.9}}
.tv-coin{position:absolute;right:4%;top:6%;z-index:6;background:#fff;border-radius:99px;padding:.7cqw 1.8cqw;font-weight:700;font-size:2.4cqw;color:#b07800;box-shadow:0 6px 16px rgba(0,0,0,.15);animation:tvCoin 2.4s ease forwards}
@keyframes tvCoin{0%{opacity:0;transform:translateY(20px) scale(.6)}15%,75%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-20px)}}
/* beats: elements appear (data-b), leave (data-x) or change (data-s1..s4) as the narration goes */
.tv [data-b]{opacity:0}
.tv [data-b].on{opacity:1;animation:var(--an,tvPop) .75s cubic-bezier(.2,1.45,.4,1) var(--d,0s) both}
.tv svg [data-b],.tv svg .st,.tv svg .lp{transform-box:fill-box;transform-origin:center}
.a-up{--an:tvUp}.a-drop{--an:tvDrop}.a-fade{--an:tvFade}.a-left{--an:tvLeft}.a-right{--an:tvRight}.a-grow{--an:tvGrow}.a-spin{--an:tvSpinIn}
.tv svg .a-grow{transform-origin:bottom}
@keyframes tvPop{from{opacity:0;transform:scale(.2)}}@keyframes tvUp{from{opacity:0;transform:translateY(40px)}}@keyframes tvDrop{0%{opacity:0;transform:translateY(-160px)}60%{opacity:1;transform:translateY(8px)}80%{transform:translateY(-4px)}}
@keyframes tvFade{from{opacity:0}}@keyframes tvLeft{from{opacity:0;transform:translateX(-120px)}}@keyframes tvRight{from{opacity:0;transform:translateX(120px)}}@keyframes tvGrow{from{opacity:0;transform:scaleY(0)}}@keyframes tvSpinIn{from{opacity:0;transform:rotate(-200deg) scale(.2)}}
.tv .a-draw{opacity:1!important;stroke-dasharray:1;stroke-dashoffset:1}.tv .a-draw.on{animation:tvDraw 1.1s ease var(--d,0s) forwards}@keyframes tvDraw{to{stroke-dashoffset:0}}
.tv [data-x].x{opacity:0!important;transition:opacity .45s}
.tv .st{transition:transform 1s cubic-bezier(.3,1.25,.5,1)}.tv .st.s1{transform:var(--t1)}.tv .st.s2{transform:var(--t2)}.tv .st.s3{transform:var(--t3)}.tv .st.s4{transform:var(--t4)}
.tv .fs{transition:fill .5s,opacity .5s}.tv .fs.s1{fill:var(--f1)}.tv .fs.s2{fill:var(--f2)}.tv .fs.s3{fill:var(--f3)}
.tv .tt{font-family:"Fredoka","Baloo 2",ui-rounded,"Nunito",system-ui,sans-serif;font-weight:600}
.tv .lp-bob{animation:tvBob 2.2s ease-in-out infinite}@keyframes tvBob{50%{transform:translateY(-6px)}}
.tv .lp-jig{animation:tvJig .35s ease-in-out infinite alternate}@keyframes tvJig{from{transform:translate(-1.5px,1px)}to{transform:translate(1.5px,-1px)}}
.tv .lp-pulse{animation:tvPul 1.2s ease-in-out infinite}@keyframes tvPul{50%{transform:scale(1.12)}}
.tv .lp-spin{animation:tvSpin 6s linear infinite}
.tv .lp-flow{stroke-dasharray:6 10;animation:tvFlow 1s linear infinite}@keyframes tvFlow{to{stroke-dashoffset:-16}}
.tv .lp-fall{animation:tvRain 1.1s linear infinite}@keyframes tvRain{from{transform:translateY(-14px);opacity:0}30%{opacity:1}to{transform:translateY(46px);opacity:0}}
.tv .lp-rise{animation:tvRise 2.2s ease-in infinite}@keyframes tvRise{from{transform:translateY(20px);opacity:0}40%{opacity:1}to{transform:translateY(-40px);opacity:0}}
.tv .lp-zoom{animation:tvZoom 1.6s ease-in-out infinite alternate}@keyframes tvZoom{from{transform:translate(-14px,10px)}to{transform:translate(16px,-12px)}}
.tv .lp-glow{animation:tvGlow 1s ease-in-out infinite alternate}@keyframes tvGlow{from{opacity:.35}to{opacity:1}}
/* Pip the owl */
.pip-body{transform-box:fill-box;transform-origin:50% 100%;animation:pipBob 2.6s ease-in-out infinite}
@keyframes pipBob{50%{transform:translateY(-5px) rotate(-1.5deg)}}
.pip-lid{transform-box:fill-box;transform-origin:50% 0;transform:scaleY(0);animation:pipBlink 4.4s infinite}
@keyframes pipBlink{0%,93%,100%{transform:scaleY(0)}96%{transform:scaleY(1)}}
.pip-eyes{transition:transform .4s ease}.look .pip-eyes{transform:translate(5px,1px)}.think .pip-eyes{transform:translate(4px,-6px)}
.pip-jaw{transform-box:fill-box;transform-origin:50% 0}.talk .pip-jaw{animation:pipJaw .2s ease-in-out infinite alternate}
@keyframes pipJaw{to{transform:translateY(3px) scaleY(1.55)}}
.pip-wr,.pip-wl{transform-box:fill-box;transition:transform .45s cubic-bezier(.3,1.6,.5,1)}.pip-wr{transform-origin:15% 12%}.pip-wl{transform-origin:85% 12%}
.point .pip-wr{transform:rotate(-62deg)}.think .pip-wr{transform:rotate(-112deg) translate(6px,4px)}
.cheer .pip-wr{transform:rotate(-125deg)}.cheer .pip-wl{transform:rotate(125deg)}.cheer .pip-body{animation:pipJump .55s ease-in-out infinite}
.wave .pip-wr{animation:pipWave .5s ease-in-out infinite alternate}@keyframes pipWave{from{transform:rotate(-95deg)}to{transform:rotate(-140deg)}}
@keyframes pipJump{50%{transform:translateY(-16px)}}
.pip-tassel{transform-box:fill-box;transform-origin:50% 0;animation:pipTas 1.8s ease-in-out infinite}@keyframes pipTas{50%{transform:rotate(14deg)}}
.oops .pip-wl{transform:rotate(40deg)}.oops .pip-wr{transform:rotate(-40deg)}
@media(max-width:620px){
.tv-stage{aspect-ratio:10/12}.tv-board{left:2.5%;right:2.5%;top:3%;bottom:33%;padding:3.4cqw}
.tv-pip{width:30%;left:0;bottom:1%}.tv-q{left:24%;top:auto;bottom:24%}
.tv-bubble{left:31%;right:2.5%;bottom:3%;height:25%;font-size:clamp(13px,3.6cqw,17px);padding:0 3cqw}
.tv-ttl small{font-size:3.4cqw}.tv-ttl h3{font-size:9cqw}.tv-ttl p{font-size:3.8cqw}.tv-h{font-size:3.6cqw}.tv-card{font-size:3.7cqw;padding:2cqw 2.6cqw}.tv-card i{width:6.4cqw;height:6.4cqw;font-size:3.4cqw}
.tv-chalk{font-size:3.9cqw}.tv-chalk .tv-qq{font-size:4cqw}.tv-opts{grid-template-columns:1fr}.tv-opt{font-size:3.7cqw;padding:2cqw 2.6cqw}.tv-skip{font-size:3.2cqw}
.tv-stamp b{font-size:8cqw}.tv-stamp small{font-size:3.6cqw}.tv-end h3{font-size:8cqw}.tv-end p{font-size:3.8cqw}.tv-endb button{font-size:3.7cqw;padding:2.2cqw 3.6cqw}
.tv-warn svg{width:20cqw;height:20cqw}.tv-poster b{font-size:5.6cqw}.tv-poster i{width:22cqw;height:22cqw}.tv-go{margin-left:0;width:100%}}

/* ---------- soft 3D look (Panda and Bunny, like the YouTube story lessons) ---------- */
.tv-stage{background:#cfe6f6;border-radius:28px;box-shadow:0 24px 60px rgba(40,34,96,.22),0 2px 0 rgba(255,255,255,.6) inset}
.tv-bg{background:var(--tv-bgimg,url(/images/learn/stage/playroom.webp)) center/cover;transform:scale(1.04)}
.tv-glow{position:absolute;inset:0;background:radial-gradient(120% 80% at 70% 30%,rgba(255,255,255,.28),transparent 60%),linear-gradient(180deg,rgba(255,244,230,.18),rgba(40,30,80,.10))}
.tv-board{left:26%;right:3%;top:5%;bottom:27%;background:linear-gradient(180deg,rgba(255,255,255,.93),rgba(255,255,255,.84));-webkit-backdrop-filter:blur(14px) saturate(1.2);backdrop-filter:blur(14px) saturate(1.2);border-radius:30px;border:1.5px solid rgba(255,255,255,.9);box-shadow:0 2px 0 #fff inset,0 -6px 18px rgba(124,92,255,.06) inset,0 22px 44px rgba(46,36,110,.20)}
.tv-board.chalk{background:radial-gradient(120% 90% at 30% 15%,#3f8a78,#2b6157 60%,#21504a);border:0;border-radius:30px;box-shadow:inset 0 0 0 10px #e2a86a,inset 0 0 0 13px #c98b4b,inset 0 3px 0 13px rgba(255,255,255,.25),inset 0 0 50px rgba(0,0,0,.25),0 22px 44px rgba(46,36,110,.22)}
.tv-pip{left:0;bottom:0;width:25.5%;z-index:3;filter:drop-shadow(0 14px 16px rgba(40,30,80,.28))}
.tv-pip .tvc,.tv-bun .tvc{width:100%;height:auto;display:block}
.tv-bun{position:absolute;right:.5%;bottom:0;width:15%;z-index:3;filter:drop-shadow(0 12px 14px rgba(40,30,80,.25))}
.tv-q{left:20%;top:30%;background:linear-gradient(#fff,#f1ecff);box-shadow:0 8px 18px rgba(46,36,110,.22)}
.tv-bubble{left:26%;right:16.5%;bottom:3.2%;height:19%;border-radius:24px;background:linear-gradient(180deg,#fff,#f7f5ff);box-shadow:0 2px 0 #fff inset,0 14px 30px rgba(46,36,110,.20);padding-top:1.2cqw}
.tv-bubble::before{border-right-color:#fff}
.tv-who{position:absolute;left:2cqw;top:-1.5cqw;background:linear-gradient(#8b6dff,#6a4dff);color:#fff;font-weight:600;font-size:1.6cqw;line-height:1;padding:.6cqw 1.5cqw;border-radius:99px;box-shadow:0 4px 10px rgba(106,77,255,.35)}
.tv-bubble .w.c{background:#ffe27a;box-shadow:0 0 0 2px #ffe27a}
.tv-poster{background:linear-gradient(180deg,rgba(30,24,70,.05),rgba(30,24,70,.38));-webkit-backdrop-filter:none;backdrop-filter:none}
.tv-poster i{background:radial-gradient(circle at 35% 28%,#fff3b8 0 12%,#ffd54a 38%,#ffb81f 100%);box-shadow:0 10px 0 #e09a12,0 22px 40px rgba(0,0,0,.28),inset 0 -6px 12px rgba(200,110,0,.25)}
.tv-poster b{font-size:3.8cqw;letter-spacing:.01em;text-shadow:0 3px 0 rgba(0,0,0,.12),0 6px 20px rgba(0,0,0,.35)}
.tv-ttl small{background:linear-gradient(#8b6dff,#6a4dff);box-shadow:0 5px 14px rgba(106,77,255,.35)}
.tv-ttl h3{font-size:6.6cqw;color:#ff6a3d;text-shadow:0 .35cqw 0 #fff,.35cqw 0 0 #fff,-.35cqw 0 0 #fff,0 -.35cqw 0 #fff,.25cqw .25cqw 0 #fff,-.25cqw .25cqw 0 #fff,0 1.2cqw 1.6cqw rgba(60,30,90,.25)}
.tv-ttl p{color:#4b4f6b}
.tv-h{color:#6a4dff}
.tv-card{background:linear-gradient(180deg,#fff,#f4f6ff);border-radius:20px;box-shadow:0 2px 0 #fff inset,0 8px 18px rgba(46,36,110,.10)}
.tv-card i{background-image:radial-gradient(circle at 35% 28%,rgba(255,255,255,.55),transparent 45%)!important;box-shadow:0 4px 8px rgba(0,0,0,.15),inset 0 -3px 6px rgba(0,0,0,.12)}
.tv-opt{border-radius:20px;background:linear-gradient(180deg,#fff,#eef2ff);box-shadow:0 6px 0 #c6cdea,0 12px 20px rgba(0,0,0,.18)}
.tv-opt:hover{background:linear-gradient(180deg,#fffdf2,#fff3c4)}
.tv-opt.ok{background:linear-gradient(180deg,#d6ffe9,#a6efc8);box-shadow:0 6px 0 #5cc794,0 12px 20px rgba(0,0,0,.18)}
.tv-opt.no{background:linear-gradient(180deg,#ffe8e1,#ffc9ba);box-shadow:0 6px 0 #ef9479,0 12px 20px rgba(0,0,0,.18)}
.tv-stamp b{background:radial-gradient(circle at 30% 25%,#fff3b8 0 10%,#ffd54a 40%,#ffbd2e);box-shadow:0 8px 0 #e09a12,0 18px 30px rgba(0,0,0,.18);border-radius:26px}
.tv-endb .p{background:linear-gradient(#ff8a66,#ff6a3d);box-shadow:0 6px 0 #d9502c,0 12px 22px rgba(255,106,61,.35)}
.tv-endb button{border-radius:20px}
.tv-ib{background:linear-gradient(#fff,#eef2ff);box-shadow:0 3px 0 #d3daf0,0 6px 14px rgba(46,36,110,.10)}
.tv-pp{background:radial-gradient(circle at 35% 28%,#ffb39c,#ff6a3d 55%)!important;box-shadow:0 5px 0 #d9502c,0 10px 20px rgba(255,106,61,.35)}
.tv-go{border-radius:18px;background:linear-gradient(#3a5bd0,#1f3c88);box-shadow:0 5px 0 #142a66,0 10px 20px rgba(31,60,136,.3)}
.tv-prog{height:10px;background:#e8ecf7;box-shadow:inset 0 1px 2px rgba(0,0,0,.08)}
.tv-chap button{border-radius:99px}
@media(max-width:620px){
.tv-bg{background-position:30% center}
.tv-board{left:2.5%;right:2.5%;top:3%;bottom:33%}
.tv-pip{width:31%}.tv-bun{width:19%}
.tv-bubble{left:31%;right:19%;height:26%;padding-top:2.4cqw}
.tv-who{font-size:3cqw;top:-2.6cqw;padding:1cqw 2.4cqw}}

.tv-soft :is(circle,rect,ellipse,path,polygon,polyline){filter:url(#tvSoft)}
.tv-poster{flex-direction:row;justify-content:center;align-items:flex-end;gap:1.6cqw;padding:0 0 18.5% 23%}
.tv-poster i{width:11cqw;height:11cqw}
.tv-poster b{font-size:3.4cqw;margin-bottom:3cqw;color:#3b2f7a;text-shadow:none}
.tv-stage:has(.tv-poster) .tv-bubble,.tv-stage:has(.tv-poster) .tv-who{opacity:0}
.tv-stage:has(.tv-poster) .tv-ttl{margin-top:-10cqw}
@media(max-width:620px){.tv-q{top:auto;left:26%;bottom:29%}
.tv-poster{padding:0 0 46% 0}.tv-poster i{width:18cqw;height:18cqw}.tv-poster b{font-size:5cqw;margin-bottom:5cqw}.tv-stage:has(.tv-poster) .tv-ttl{margin-top:-22cqw}}

.tv-meter{position:absolute;left:2.2%;top:4%;z-index:4;display:flex;gap:.6cqw;background:rgba(255,255,255,.75);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);padding:.7cqw 1cqw;border-radius:99px;box-shadow:0 6px 16px rgba(46,36,110,.18)}
.tv-meter i{width:3.2cqw;height:3.2cqw;background:#d6dbea;clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);transition:background .3s}
.tv-meter i.on{background:radial-gradient(circle at 40% 30%,#fff6c2,#ffc83d 45%,#f0a500);animation:tvStarPop .6s cubic-bezier(.2,1.8,.4,1)}
@keyframes tvStarPop{0%{transform:scale(.3)}60%{transform:scale(1.5)}}
.tv-who.b{background:linear-gradient(#ff9cc0,#ff6fa3);box-shadow:0 4px 10px rgba(255,111,163,.35)}
.bsay .tv-bubble::before{left:auto;right:-13px;border-right-color:transparent;border-left:14px solid #fff}
.tv-tap{cursor:pointer}.tv-tap .ck{opacity:0;transform:translateY(-120px)}.tv-tap.full .ck{opacity:1;transform:none;transition:transform .55s cubic-bezier(.3,1.5,.5,1),opacity .2s}
.tv-tap.full .ck:nth-of-type(2){transition-delay:.12s}.tv-tap.full .ck:nth-of-type(3){transition-delay:.24s}
.tv-tap .ring{opacity:0}.tapping .tv-tap:not(.full) .ring{opacity:1;animation:tvRing 1.1s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes tvRing{50%{transform:scale(1.08);opacity:.5}}
.tv-tap .lab{opacity:0}.tv-tap.full .lab{opacity:1;transition:opacity .3s .5s}
.tv-tap:hover:not(.full) ellipse{filter:brightness(1.03)}
.tv-guess{display:flex;flex-direction:column;height:100%;justify-content:center;gap:1.2cqw}.tv-guess .tv-viz{height:auto;flex:none}
.tv-opts.g3{grid-template-columns:repeat(3,1fr);gap:2cqw}.tv-opts.g3 .tv-opt{text-align:center;font-size:4.6cqw;font-weight:700;padding:1.6cqw 0;border-radius:24px}
.tv .tv-opt{font-size:2.6cqw!important;font-weight:600!important}.tv .tv-opts.g3 .tv-opt{font-size:4.6cqw!important;font-weight:700!important}
@media(max-width:620px){.tv-meter i{width:5cqw;height:5cqw}.tv .tv-opt{font-size:3.9cqw!important}.tv .tv-opts.g3 .tv-opt{font-size:7cqw!important}}

.tv-cards{display:flex;flex-direction:column;justify-content:center;gap:1.6cqw;height:100%}
.tv-pic{width:100%;height:auto;max-height:42%;flex:none}
.tv-eq{align-self:center;background:radial-gradient(circle at 30% 25%,#fff3b8 0 10%,#ffd54a 45%,#ffbd2e);color:#1d2b53;font-weight:700;font-size:3.1cqw;padding:1cqw 2.8cqw;border-radius:99px;box-shadow:0 6px 0 #e09a12,0 12px 22px rgba(0,0,0,.14)}
.tv-flips{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1.6cqw}.tv-flips.n2{grid-template-columns:repeat(2,minmax(0,1fr))}.tv-flips.n4{grid-template-columns:repeat(4,minmax(0,1fr))}
.tv-flip{font:inherit;border:0;padding:0;background:none;height:14cqw;perspective:900px;cursor:pointer}.tv-flip .bk small{display:block;font-size:1.55cqw;font-weight:600;color:#7c5cff;margin-bottom:.4cqw}
.tv-flip .in{position:relative;display:block;width:100%;height:100%;transition:transform .6s cubic-bezier(.3,1.4,.5,1);transform-style:preserve-3d}
.tv-flip.flip .in{transform:rotateY(180deg)}
.tv-flip .fr,.tv-flip .bk{position:absolute;inset:0;border-radius:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:.8cqw;text-align:center;-webkit-backface-visibility:hidden;backface-visibility:hidden}
.tv-flip .fr{background:radial-gradient(circle at 30% 22%,rgba(255,255,255,.45),transparent 45%),var(--c);color:#fff;box-shadow:0 6px 0 rgba(0,0,0,.16),0 12px 22px rgba(46,36,110,.18)}
.tv-flip .fr b{font-size:2.7cqw;font-weight:700;line-height:1.1}.tv-flip .fr small{font-size:1.6cqw;opacity:.9;margin-top:.5cqw}
.tv-flip .bk{transform:rotateY(180deg);background:linear-gradient(#fff,#f3f5ff);color:#1d2b53;font-weight:600;font-size:2.35cqw;line-height:1.2;box-shadow:0 6px 0 #d3daf0,0 12px 22px rgba(46,36,110,.14)}
.tv-flip:not(.flip):not(.next) .fr{filter:saturate(.55) brightness(1.08);opacity:.75}
.tv-flip.next .in{animation:tvNudge 1.2s ease-in-out infinite}@keyframes tvNudge{50%{transform:translateY(-6px) scale(1.04)}}
.tv-gq{align-self:center;background:linear-gradient(#fff,#f3f5ff);border-radius:24px;padding:1.6cqw 3.4cqw;font-size:4.2cqw;font-weight:700;color:#1d2b53;box-shadow:0 2px 0 #fff inset,0 10px 24px rgba(46,36,110,.14);margin-bottom:2cqw;text-align:center}
@media(max-width:620px){.tv-flips,.tv-flips.n3,.tv-flips.n4{grid-template-columns:repeat(2,minmax(0,1fr))}.tv-flip{height:17cqw}.tv-flip .fr b{font-size:4cqw}.tv-flip .fr small{font-size:2.8cqw}.tv-flip .bk{font-size:3.4cqw}.tv-eq{font-size:4.4cqw}.tv-gq{font-size:6cqw}}

.tv-pip.fr{width:19.2%}.tv-bun.fr{width:11.4%}
.tv-pip.fr.talk .tvc,.tv-bun.fr.talk .tvc{animation:tvTalk .5s ease-in-out infinite;transform-origin:50% 100%}
@keyframes tvTalk{50%{transform:translateY(-2.5%) scaleY(1.02) rotate(-1deg)}}.tv-pip.fr:not(.talk) .tvc,.tv-bun.fr:not(.talk) .tvc{animation:tvBreathe 3.2s ease-in-out infinite;transform-origin:50% 100%}@keyframes tvBreathe{50%{transform:translateY(-.8%) scaleY(1.012)}}
@media(max-width:620px){.tv-pip.fr{width:23.4%}.tv-bun.fr{width:14.3%}}
`;

  /* ---------------- Panda (teacher) and Bunny (sidekick): soft 3D clips, the same characters as the YouTube story lessons ---------------- */
  var IMG = window.TT_IMG || "/images/learn/stage/", CIMG = IMG.replace(/stage\/$/, "cast/");
  var PIP = '<img class="tvc" src="' + CIMG + 'panda-idle.webp" alt="" width="346" height="520">';
  var BUN = '<img class="tvc" src="' + CIMG + 'bunny-idle.webp" alt="" width="399" height="520">';
  /* the cast: any two can share a lesson (teacher on the left, co-star on the right) */
  var CH = { panda: { n: "Panda", p: 1.05 }, bunny: { n: "Bunny", p: 1.55 }, fox: { n: "Fox", p: 1.25 }, koala: { n: "Koala", p: 1.2 }, kitten: { n: "Kitten", p: 1.5 }, puppy: { n: "Puppy", p: 1.35 },
    piglet: { n: "Piglet", p: 1.42 }, duckling: { n: "Duckling", p: 1.6 }, hedgehog: { n: "Hedgehog", p: 1.3 }, elephant: { n: "Elephant", p: .92 }, lion: { n: "Lion", p: .86 }, polarbear: { n: "Polar Bear", p: .98 } };
  function art(ch, st) {
    if (ch === "panda") return { cheer: "panda-cheer", yay: "panda-cheer", talk: "panda-talk", point: "panda-point", idle: "panda-idle", oh: "panda-idle" }[st];
    if (ch === "bunny") return { cheer: "bunny-yay", yay: "bunny-yay", talk: "bunny-talk", point: "bunny-talk", idle: "bunny-idle", oh: "bunny-oh" }[st];
    return "f-" + ch; }
  function preload() { ["panda-talk", "panda-point", "panda-cheer", "bunny-talk", "bunny-yay", "bunny-oh"].forEach(function (n) { var im = new Image(); im.src = CIMG + n + ".webp"; }); }
  var BG = '<div class="tv-bg" aria-hidden="true"></div><div class="tv-glow" aria-hidden="true"></div>';
  var ICON = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12-7.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.5"/><rect x="14" y="5" width="4" height="14" rx="1.5"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2v14H6zM20 5v14L9 12z"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 5h2v14h-2zM4 5v14l11-7z"/></svg>',
    snd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg>',
    mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/></svg>',
    full: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="m12 2 3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6z" fill="#ffc83d" stroke="#e0a412" stroke-width="1.2" stroke-linejoin="round"/></svg>',
    warn: '<svg viewBox="0 0 100 100"><path d="M50 8 94 88H6z" fill="#ffc83d" stroke="#e0a412" stroke-width="5" stroke-linejoin="round"/><rect x="45" y="36" width="10" height="28" rx="5" fill="#1d2b53"/><circle cx="50" cy="75" r="6" fill="#1d2b53"/></svg>'
  };

  /* ---------------- small helpers ---------------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function sentences(t) { return String(t).replace(/\s+/g, " ").match(/[^.!?]+[.!?]+["”’]?|[^.!?]+$/g).map(function (x) { return x.trim(); }).filter(Boolean); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  var AC = null;
  function fx(kind, muted) { if (muted) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); var t0 = AC.currentTime;
      var seq = { pop: [[620, .07], [930, .08]], ding: [[880, .12], [1320, .22]], tada: [[523, .1], [659, .1], [784, .1], [1047, .3]], oops: [[330, .14], [262, .2]], whoosh: [[300, .05], [500, .05], [800, .06]] }[kind] || [];
      seq.forEach(function (n) { var o = AC.createOscillator(), g = AC.createGain(); o.type = kind === "oops" ? "triangle" : "sine"; o.frequency.value = n[0]; g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(.11, t0 + .015); g.gain.exponentialRampToValueAtTime(.0001, t0 + n[1]); o.connect(g); g.connect(AC.destination); o.start(t0); o.stop(t0 + n[1] + .02); t0 += n[1] * .8; }); } catch (e) {} }
  function confetti(stage) { var c = document.createElement("div"); c.className = "tv-conf"; var col = ["#ff7a59", "#ffc83d", "#2fbf9b", "#7c5cff", "#4aa8ff", "#ff8fb1"];
    c.innerHTML = Array.from({ length: 46 }, function (_, i) { return '<i style="left:' + Math.random() * 100 + "%;background:" + col[i % col.length] + ";--x:" + (Math.random() * 120 - 60) + "px;--r:" + (Math.random() * 900 - 450) + "deg;animation-delay:" + Math.random() * .5 + "s;animation-duration:" + (2 + Math.random() * 1.4) + 's"></i>'; }).join("");
    stage.appendChild(c); setTimeout(function () { c.remove(); }, 4200); }
  function loadFont() { if (document.getElementById("tvFont")) return; var l = document.createElement("link"); l.id = "tvFont"; l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&display=swap"; document.head.appendChild(l); }
  function addCSS() { if (document.getElementById("tvCss")) return; var s = document.createElement("style"); s.id = "tvCss"; s.textContent = CSS; document.head.appendChild(s); }

  /* ---------------- a "your turn" question: 4 choices ---------------- */
  function choices(ex, X, id) {
    if (ex.k === "mcq") return { o: ex.o.slice(), a: ex.a };
    var a = ex.a, right = X.showAns(a), seen = {}, out = [right]; seen[right] = 1;
    var add = function (aa) { var s = X.showAns(aa); if (!seen[s] && out.length < 4) { seen[s] = 1; out.push(s); } };
    if (a.type === "num") { var st = a.dp ? Math.pow(10, -a.dp) : 1, v = a.v;
      [v + st, v - st, v + 10 * st, v - 10 * st, v * 10, v / 10, v + 2 * st, v * 2].forEach(function (x) { x = Math.round(x / st) * st; if (x > 0 && Math.abs(x - v) > 1e-9) add(Object.assign({}, a, { v: +x.toFixed(a.dp || 0) })); }); }
    else if (a.type === "frac") { [[a.n + 1, a.d], [a.n - 1, a.d], [a.n, a.d + 1], [a.d, a.n], [a.n + 2, a.d]].forEach(function (p) { if (p[0] > 0 && p[1] > 0 && p[0] * a.d !== a.n * p[1]) add(Object.assign({}, a, { n: p[0], d: p[1] })); }); }
    else if (a.type !== "num" && a.type !== "frac" && /^\d+\s*:\s*\d+(\s*:\s*\d+)?$/.test(right)) { var n = right.split(/\s*:\s*/).map(Number); [n.slice().reverse(), n.map(function (x) { return x * 2; }), n.map(function (x, i) { return i ? x + 1 : x; }), n.map(function (x) { return x * 3; })].forEach(function (m) { var s2 = m.join(":"); if (!seen[s2] && out.length < 4) { seen[s2] = 1; out.push(s2); } }); }
    else if (a.type !== "num" && a.type !== "frac") { var m2 = String(ex.t).replace(/<[^>]+>/g, "").match(/\(([a-z]+)\)|“([a-z]+)”/i), base = m2 && (m2[1] || m2[2]);
      if (base) (id === "en-past" ? [base + "ed", base + "s", base] : id === "en-plural" ? [base + "s", base + "es", base] : id === "en-compare" ? [base + "er", "more " + base, "most " + base, base + "est"] : []).forEach(function (w) { if (!seen[w] && out.length < 4) { seen[w] = 1; out.push(w); } }); }
    if (out.length < 3) return null;
    for (var i = out.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), tmp = out[i]; out[i] = out[j]; out[j] = tmp; }
    return { o: out, a: out.indexOf(right) };
  }


  /* ---------------- story lessons: short lines, Panda and Bunny take turns, something to tap every few seconds ---------------- */
  var COOKIE = function (x, y, r, cls) { return '<g class="' + (cls || "") + '"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#d99a52"/><circle cx="' + (x - r * .35) + '" cy="' + (y - r * .25) + '" r="' + r * .16 + '" fill="#6b3e1e"/><circle cx="' + (x + r * .3) + '" cy="' + (y - r * .05) + '" r="' + r * .14 + '" fill="#6b3e1e"/><circle cx="' + (x - r * .05) + '" cy="' + (y + r * .38) + '" r="' + r * .15 + '" fill="#6b3e1e"/></g>'; };
  var PLATE = function (x, y, rx) { return '<ellipse cx="' + x + '" cy="' + (y + 6) + '" rx="' + rx + '" ry="' + rx * .3 + '" fill="#d9def0"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + rx * .32 + '" fill="#fff" stroke="#e3e8f6" stroke-width="3"/>'; };
  var SOFT = '<defs><filter id="tvSoft" x="-10%" y="-10%" width="120%" height="130%"><feGaussianBlur in="SourceAlpha" stdDeviation="2.2" result="b"/><feSpecularLighting in="b" surfaceScale="3" specularConstant=".55" specularExponent="16" lighting-color="#fff" result="sp"><feDistantLight azimuth="235" elevation="52"/></feSpecularLighting><feComposite in="sp" in2="SourceAlpha" operator="in" result="hl"/><feComposite in="SourceGraphic" in2="hl" operator="arithmetic" k2="1" k3=".55"/><feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#2e246e" flood-opacity=".18"/></filter></defs>';
  var VOICE = {};   /* line text -> recorded clip in /images/learn/voice/ (filled by a story that has recordings) */
  var STORY = {
    "p3-mul": function () {
      var plates = [0, 1, 2, 3].map(function (k) { var x = 90 + k * 140, y = 228;
        return '<g class="tv-tap" data-k="' + k + '"><ellipse class="ring" cx="' + x + '" cy="' + y + '" rx="70" ry="30" fill="none" stroke="#7c5cff" stroke-width="4" stroke-dasharray="10 9"/>' + PLATE(x, y, 58) +
          COOKIE(x - 24, y - 12, 18, "ck") + COOKIE(x + 24, y - 12, 18, "ck") + COOKIE(x, y - 34, 18, "ck") +
          '<text class="tt lab" x="' + x + '" y="' + (y + 64) + '" text-anchor="middle" font-size="30" fill="#7c5cff">' + (3 * (k + 1)) + "</text></g>"; }).join("");
      var five = [0, 1, 2, 3, 4].map(function (k) { var x = 70 + k * 115, y = 120; return PLATE(x, y, 44) + COOKIE(x - 15, y - 10, 15) + COOKIE(x + 15, y - 10, 15); }).join("");
      return [
        { name: "Party!", html: '<div class="tv-ttl"><small>P3 Maths · Multiplication</small><h3>Bunny\u2019s Cookie Party</h3><p>Help Bunny get ready!</p></div>',
          beats: [{ who: "B", say: "Panda! My party starts soon!", pose: "wave", bun: "bunny-yay", fx: "tada" },
            { who: "P", say: "Yay, a party! What do you need?", pose: "look" },
            { who: "B", say: "Cookies! Lots and lots of cookies!", bun: "bunny-yay" }] },
        { name: "Fill the plates", html: '<svg class="tv-viz" viewBox="0 0 600 340">' + SOFT + '<text class="tt" x="22" y="44" font-size="26" fill="#5a6479">4 plates</text>' +
            '<g data-x="2"><text class="tt cnt" x="300" y="92" text-anchor="middle" font-size="76" fill="#ff6a3d">?</text></g>' +
            '<g data-b="2" class="a-pop"><rect x="150" y="34" width="300" height="78" rx="39" fill="#ffd54a"/><text class="tt" x="300" y="92" text-anchor="middle" font-size="54" fill="#1d2b53">4 × 3 = 12</text></g>' +
            '<g class="tv-soft">' + plates + "</g></svg>",
          beats: [{ who: "B", say: "I have 4 plates.", bun: "bunny-talk" },
            { who: "P", say: "Let's put 3 cookies on each plate. Tap a plate!", pose: "point",
              tap: function (b, done, H) { var n = 0, cnt = b.querySelector(".cnt"); b.classList.add("tapping");
                [].forEach.call(b.querySelectorAll(".tv-tap"), function (g) { g.onclick = function () { if (g.classList.contains("full")) return; g.classList.add("full"); n++;
                  cnt.textContent = 3 * n; H.fx("pop"); H.say(["Three!", "Six!", "Nine!", "Twelve!"][n - 1], "P");
                  if (n === 4) { b.classList.remove("tapping"); setTimeout(done, 1500); } }; }); } },
            { who: "P", say: "4 groups of 3 make 12.", pose: "point" },
            { who: "B", say: "4 times 3 is 12! That's multiplication!", pose: "cheer", bun: "bunny-yay", fx: "tada", conf: true, star: true }] },
        { name: "Quick guess", html: '<div class="tv-guess"><svg class="tv-viz" viewBox="0 0 600 175">' + SOFT + '<g class="tv-soft">' + five + '</g><text class="tt" x="300" y="172" text-anchor="middle" font-size="24" fill="#5a6479">5 plates · 2 cookies on each</text></svg>' +
            '<div class="tv-opts g3">' + ["7", "10", "52"].map(function (o, i) { return '<button class="tv-opt" data-i="' + i + '">' + o + "</button>"; }).join("") + "</div></div>",
          wait: { a: 1, free: true, ok: "Yes! 5 groups of 2 make 10!", no: "Let's count by twos. 2, 4, 6, 8, 10!" },
          beats: [{ who: "B", say: "Oh! More friends are coming!", bun: "bunny-oh", fx: "whoosh" },
            { who: "B", say: "Now I have 5 plates, with 2 cookies each.", bun: "bunny-talk" },
            { who: "P", say: "How many cookies? Tap your guess!", pose: "think", act: function (b) { [].forEach.call(b.querySelectorAll(".tv-opt"), function (o, i) { setTimeout(function () { o.classList.add("on"); }, 150 + i * 160); }); } }] }
      ];
    }
  };
  Object.assign(STORY["p3-mul"], { ex: { t: "What is 6 × 7?", a: { type: "num", v: 42 }, w: "6 × 7 means 6 groups of 7; count by sevens: 7, 14, 21, 28, 35, 42" },
    ask: "Your turn! What is 6 times 7?", ok: "Yes! You're a multiplication star!", no: "Good try! Let's work it out together.", skip: "No problem. Let's work it out together.",
    steps: ["6 times 7 means 6 groups of 7.", "Count by sevens. 7, 14, 21, 28, 35, 42!"], ta: "Ta-da! The answer is 42.", voice: null, custom: true, bg: "playroom" });


  /* ---------------- story lessons from data (player-stories.js) ---------------- */
  var SWEET = function (x, y, r, cls, c) { return '<g class="' + (cls || "") + '"><path d="M' + (x - r * 1.9) + " " + (y - r * .7) + "L" + (x - r * .8) + " " + y + "L" + (x - r * 1.9) + " " + (y + r * .7) + 'z" fill="' + c + '"/><path d="M' + (x + r * 1.9) + " " + (y - r * .7) + "L" + (x + r * .8) + " " + y + "L" + (x + r * 1.9) + " " + (y + r * .7) + 'z" fill="' + c + '"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/><path d="M' + (x - r * .5) + " " + (y - r * .55) + "q" + r * .5 + " " + (-r * .3) + " " + r + ' 0" stroke="#fff" stroke-width="2.5" fill="none" opacity=".7"/></g>'; };
  var PICS = {
    lshape: '<g class="tv-soft"><rect x="200" y="14" width="198" height="72" rx="6" fill="#8fd3ff"/><rect x="200" y="86" width="66" height="96" rx="6" fill="#ffb3c7"/></g>' +
      '<text class="tt" x="299" y="58" text-anchor="middle" font-size="26" fill="#1d4e7a">A</text><text class="tt" x="233" y="142" text-anchor="middle" font-size="26" fill="#8a2346">B</text>' +
      '<text class="tt" x="299" y="9" text-anchor="middle" font-size="17" fill="#5a6479">6 m</text><text class="tt" x="410" y="55" font-size="17" fill="#5a6479">3 m</text><text class="tt" x="233" y="200" text-anchor="middle" font-size="17" fill="#5a6479">2 m</text><text class="tt" x="160" y="140" font-size="17" fill="#5a6479">4 m</text>',
    triangle: '<rect x="190" y="18" width="220" height="150" rx="4" fill="none" stroke="#c9d3e6" stroke-width="3" stroke-dasharray="9 7"/><g class="tv-soft"><path d="M190 168L300 18L410 168z" fill="#ffd54a"/></g><path d="M300 18V168" stroke="#7c5cff" stroke-width="3" stroke-dasharray="6 5"/>' +
      '<text class="tt" x="300" y="194" text-anchor="middle" font-size="18" fill="#5a6479">base 8 cm</text><text class="tt" x="310" y="100" font-size="18" fill="#7c5cff">height 6 cm</text>'
  };
  var FCOL = ["#ff7a59", "#7c5cff", "#2fbf9b", "#4aa8ff"];
  function shuffle(a) { var o = a.map(function (x, i) { return [x, i]; }); for (var i = o.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = o[i]; o[i] = o[j]; o[j] = t; } return o; }
  function mkStory(d, t, X) {
    var cast = d.cast || ["panda", "bunny"], nT = CH[cast[0]].n, nC = CH[cast[1]].n;
    d = JSON.parse(JSON.stringify(d).replace(/\{T\}/g, nT).replace(/\{C\}/g, nC));
    var L = function (a) { return { who: a[0], say: a[1], bun: a[0] === "B" ? "bunny-talk" : "" }; };
    var tp = d.tap, I = d.intro.length, tapScene;
    if (tp.groups) { var G = tp.groups, cols = ["#ff7a59", "#ffc83d", "#2fbf9b", "#7c5cff", "#ff8fb1"], gap = 520 / G.n;
      var POS = { 2: [[-16, -10], [16, -10]], 3: [[-24, -12], [24, -12], [0, -34]], 4: [[-24, -10], [24, -10], [-12, -34], [14, -34]] }[G.k];
      var plates = Array.from({ length: G.n }, function (_, k) { var x = 40 + gap * (k + .5), y = 228;
        return '<g class="tv-tap" data-k="' + k + '"><ellipse class="ring" cx="' + x + '" cy="' + y + '" rx="70" ry="30" fill="none" stroke="#7c5cff" stroke-width="4" stroke-dasharray="10 9"/>' + PLATE(x, y, 58) +
          POS.map(function (p, j) { return G.icon === "sweet" ? SWEET(x + p[0], y + p[1], 11, "ck", cols[(k + j) % cols.length]) : COOKIE(x + p[0], y + p[1], 17, "ck"); }).join("") +
          '<text class="tt lab" x="' + x + '" y="' + (y + 64) + '" text-anchor="middle" font-size="30" fill="#7c5cff">' + (G.each ? G.k : G.k * (k + 1)) + "</text></g>"; }).join("");
      tapScene = { html: '<svg class="tv-viz" viewBox="0 0 600 340">' + SOFT + '<text class="tt" x="22" y="44" font-size="26" fill="#5a6479">' + esc(G.label) + '</text>' +
          '<g data-b="' + I + '" class="a-pop"><rect x="150" y="62" width="300" height="78" rx="39" fill="#ffd54a"/><text class="tt" x="300" y="118" text-anchor="middle" font-size="50" fill="#1d2b53">' + esc(d.eq) + "</text></g>" +
          '<g class="tv-soft">' + plates + "</g></svg>",
        tap: function (b, done, H) { var n = 0; b.classList.add("tapping");
          [].forEach.call(b.querySelectorAll(".tv-tap"), function (g) { g.onclick = function () { if (g.classList.contains("full")) return; g.classList.add("full"); n++; H.fx("pop");
            H.say(G.says[n - 1], "P", n === G.n ? function () { b.classList.remove("tapping"); done(); } : null); }; }); } };
    } else {
      tapScene = { html: '<div class="tv-cards">' + (tp.pic ? '<svg class="tv-pic" viewBox="0 -16 600 222">' + SOFT + PICS[tp.pic] + "</svg>" : "") +
          '<div class="tv-eq a-pop" data-b="' + I + '">' + esc(d.eq) + '</div><div class="tv-flips n' + tp.cards.length + '">' +
          tp.cards.map(function (c, i) { return '<button class="tv-flip" data-k="' + i + '" style="--c:' + FCOL[i % 4] + '"><span class="in"><span class="fr"><b>' + esc(c[0]) + '</b><small>Tap!</small></span><span class="bk"><small>' + esc(c[0]) + "</small>" + esc(c[1]) + "</span></span></button>"; }).join("") + "</div></div>",
        tap: function (b, done, H) { var k = 0, cs = b.querySelectorAll(".tv-flip"); cs[0].classList.add("next");
          [].forEach.call(cs, function (c, i) { c.onclick = function () { if (i !== k) return; c.classList.remove("next"); c.classList.add("flip"); H.fx("pop"); k++;
            if (cs[k]) cs[k].classList.add("next"); H.say(tp.cards[i][2], "P", k === cs.length ? done : null); }; }); } };
    }
    var g = d.guess, go = shuffle(g.opts), gA = go.map(function (x) { return x[1]; }).indexOf(0), to = shuffle(d.turn.opts), tA = to.map(function (x) { return x[1]; }).indexOf(0);
    var hello = d.hook.map(L); hello[0].pose = "wave"; hello[0].fx = "tada"; hello[0].bun = "bunny-yay";
    var tapBeats = d.intro.map(L); tapBeats[I - 1].tap = tapScene.tap; tapBeats[I - 1].pose = "point";
    var aft = d.after.map(L); aft[aft.length - 1].pose = "cheer"; aft[aft.length - 1].bun = "bunny-yay"; aft[aft.length - 1].fx = "tada"; aft[aft.length - 1].conf = true; aft[aft.length - 1].star = true;
    var gb = g.intro.map(L); gb[gb.length - 1].pose = "think"; gb[gb.length - 1].act = function (b) { [].forEach.call(b.querySelectorAll(".tv-opt"), function (o, i) { setTimeout(function () { o.classList.add("on"); }, 150 + i * 160); }); };
    var li = 0, title = esc(d.title).split(" ").map(function (w) { return '<span style="white-space:nowrap;animation:none">' + w.split("").map(function (ch) { return '<span style="animation-delay:' + (li++ * 0.035).toFixed(2) + 's">' + ch + "</span>"; }).join("") + "</span>"; }).join(" ");
    var f = function () { return [
      { name: "Story", html: '<div class="tv-ttl"><small>' + esc(X.levelName) + " " + esc(X.subjectName) + " · " + esc(t.name) + "</small><h3>" + title + "</h3><p>A story lesson with " + esc(nT) + " and " + esc(nC) + "</p></div>", beats: hello },
      { name: "Tap and learn", html: tapScene.html, beats: tapBeats.concat(aft) },
      { name: "Quick guess", html: '<div class="tv-guess"><div class="tv-gq">' + esc(g.prompt) + '</div><div class="tv-opts g3">' + go.map(function (o, i) { return '<button class="tv-opt" data-i="' + i + '">' + esc(o[0]) + "</button>"; }).join("") + "</div></div>",
        wait: { a: gA, free: true, ok: g.ok, no: g.no }, beats: gb }]; };
    return Object.assign(f, { cast: cast, bg: d.bg, ex: { k: "mcq", t: esc(d.turn.q), o: to.map(function (x) { return esc(x[0]); }), a: tA, w: d.turn.steps.map(esc).join("; ") },
      ask: d.turn.ask, ok: "Yes! You got it! Woohoo!", no: "Good try! Let's work it out together.", skip: "No problem. Let's work it out together.", steps: d.turn.say, ta: d.turn.ta, voice: d.voice || null });
  }

  /* ---------------- the scenes of one lesson ---------------- */
  function build(t, X) {
    if (window.TTSTORY && TTSTORY[t.id] && !(STORY[t.id] && STORY[t.id].custom)) STORY[t.id] = mkStory(TTSTORY[t.id], t, X);
    var L = X.LEARN[t.id], ex = (STORY[t.id] && STORY[t.id].ex) || X.G[t.id].g(1), sc = [], idea = sentences(L[0]), oops = sentences(L[1]);
    var hi = pick(["Hi there! I'm Panda, and this is Bunny.", "Hello, friend! It's Panda and Bunny.", "Hey! Panda here, with my friend Bunny. Ready to learn?"]);
    var li = 0, title = t.name.split(" ").map(function (w) { return '<span style="white-space:nowrap;animation:none">' + w.split("").map(function (ch) { return '<span style="animation-delay:' + (li++ * 0.04).toFixed(2) + 's">' + esc(ch) + "</span>"; }).join("") + "</span>"; }).join(" ");
    sc.push({ name: "Hello", html: '<div class="tv-ttl"><small>' + esc(X.levelName) + " " + esc(X.subjectName) + "</small><h3>" + title + "</h3><p>A story lesson with Panda and Bunny</p></div>",
      beats: [{ say: hi, pose: "wave", fx: "tada" }, { say: "Today, we're learning about " + t.name.toLowerCase().replace(/^p\d /, "") + ". Let's go!", pose: "look" }] });
    while (idea.length > 3) { idea[idea.length - 2] += " " + idea.pop(); }
    var COL = ["#ff7a59", "#2fbf9b", "#7c5cff"];
    sc.push({ name: "Big idea", html: '<div><p class="tv-h">The big idea</p>' + idea.map(function (s, i) { return '<div class="tv-card a-left" data-b="' + i + '"><i style="background:' + COL[i] + '">' + (i + 1) + "</i><span>" + esc(s) + "</span></div>"; }).join("") + "</div>",
      beats: idea.map(function (s, i) { return { say: s, pose: i % 2 ? "look" : "point", fx: "pop" }; }) });
    var v = VIZ[t.id] && VIZ[t.id]();
    if (v) sc.push({ name: "See it", html: '<svg class="tv-viz" viewBox="0 0 600 340"><defs><filter id="tvSoft" x="-10%" y="-10%" width="120%" height="130%"><feGaussianBlur in="SourceAlpha" stdDeviation="2.2" result="b"/><feSpecularLighting in="b" surfaceScale="3" specularConstant=".55" specularExponent="16" lighting-color="#fff" result="sp"><feDistantLight azimuth="235" elevation="52"/></feSpecularLighting><feComposite in="sp" in2="SourceAlpha" operator="in" result="hl"/><feComposite in="SourceGraphic" in2="hl" operator="arithmetic" k2="1" k3=".55"/><feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#2e246e" flood-opacity=".18"/></filter></defs><g class="tv-soft">' + v.svg + "</g></svg>", beats: v.beats.map(function (s, i) { return { say: s, pose: i === v.beats.length - 1 ? "cheer" : i % 2 ? "look" : "point", fx: "pop" }; }) });
    var ch = choices(ex, X, t.id), q = X.exQPlain(ex);
    if (ch) sc.push({ name: "Your turn", board: "chalk", html: '<div class="tv-chalk"><div class="tv-qq">' + q + '</div><div class="tv-opts">' + ch.o.map(function (o, i) { return '<button class="tv-opt" data-i="' + i + '">' + o + "</button>"; }).join("") + '</div><button class="tv-skip" hidden>Show me how</button></div>',
      beats: [{ say: pick(["Your turn!", "Now you try!", "Let's see what you think!"]) + " " + X.sayText(ex.t), pose: "think" }, { say: "Tap the answer you think is right.", pose: "think", act: function (b) { [].forEach.call(b.querySelectorAll(".tv-opt"), function (o, i) { setTimeout(function () { o.classList.add("on"); }, i * 120); }); b.querySelector(".tv-skip").hidden = false; } }],
      wait: ch });
    else sc.push({ name: "Your turn", board: "chalk", html: '<div class="tv-chalk"><div class="tv-qq">' + q + '</div><div class="tv-count" data-n></div></div>',
      beats: [{ say: pick(["Your turn!", "Now you try!"]) + " " + X.sayText(ex.t), pose: "think" }, { say: "Think of your answer. Ready? Three, two, one!", pose: "think", act: function (b) { var n = b.querySelector("[data-n]"), k = 3; (function tick() { if (!n.isConnected) return; n.textContent = k ? k : "Go!"; n.style.animation = "none"; void n.offsetWidth; n.style.animation = ""; if (k-- > 0) setTimeout(tick, 800); })(); } }] });
    var steps = String(ex.w).split(/;\s*/).filter(Boolean);
    sc.push({ name: "How to solve", board: "chalk", html: '<div class="tv-chalk"><div class="tv-qq" style="opacity:.75">' + q + "</div>" + steps.map(function (s, i) { return '<p class="tv-ln" data-b="' + i + '"><b>' + (steps.length > 1 ? "Step " + (i + 1) + ":" : "Why:") + "</b> " + s + "</p>"; }).join("") + "</div>",
      beats: steps.map(function (s, i) { return { say: (steps.length > 1 ? ["First, ", "Next, ", "Then, ", "After that, "][Math.min(i, 3)] : "") + X.sayText(s), pose: "point", fx: "whoosh" }; }) });
    var ans = X.exA(ex);
    sc.push({ name: "Answer", html: '<div class="tv-stamp"><small>The answer is</small><b>' + ans + "</b></div>",
      beats: [{ say: pick(["Ta-da! ", "And there it is! ", "Woohoo! "]) + "The answer is " + X.sayText(String(ans)).replace(/[.!?]+$/, "") + ".", pose: "cheer", fx: "tada", conf: true }] });
    sc.push({ name: "Watch out", html: '<div class="tv-warn">' + ICON.warn + "<div>" + oops.map(function (s, i) { return '<div class="tv-card a-up" data-b="' + i + '" style="background:#fff8e1"><span>' + esc(s) + "</span></div>"; }).join("") + "</div></div>",
      beats: oops.map(function (s, i) { return { say: (i ? "" : pick(["Watch out! ", "Careful! ", "Here's a tip. "])) + s, pose: i ? "look" : "oops", fx: i ? "pop" : "oops" }; }) });
    sc.push({ name: "Great job", end: true, html: '<div class="tv-end"><div class="tv-stars">' + ICON.star + ICON.star + ICON.star + '</div><h3>Great job!</h3><p>You finished the lesson. Now show what you know!</p><div class="tv-endb"><button class="p" data-e="go">Start practising</button><button data-e="again">Watch again</button><button data-e="all">All lessons</button></div></div>',
      beats: [{ say: pick(["Great job! You're ready to practise.", "Awesome work! Now let's practise.", "You did it! Time to practise."]), pose: "cheer", fx: "tada", conf: true }] });
    if (STORY[t.id]) { var g = {}; sc.forEach(function (x) { g[x.name] = x; });
      var ST = STORY[t.id], yt = g["Your turn"]; if (yt.wait) { yt.wait.ok = ST.ok; yt.wait.no = ST.no; yt.wait.skip = ST.skip; }
      yt.beats[0].who = "P"; yt.beats[0].say = ST.ask; yt.beats[1].who = "B"; yt.beats[1].say = "You can do it! Tap your answer.";
      if (g["How to solve"]) g["How to solve"].beats.forEach(function (b, i) { b.say = ST.steps[i] || b.say; });
      g["Answer"].beats[0].say = ST.ta;
      if (g["How to solve"]) g["How to solve"].ifWrong = true; g["Answer"].ifWrong = true;
      var end = g["Great job"]; end.name = "Party time"; end.html = end.html.replace("<h3>Great job!</h3>", "<h3>" + (t.id === "p3-mul" ? "Party time!" : "Great job!") + "</h3>").replace("You finished the lesson. Now show what you know!", (t.id === "p3-mul" ? "You helped Bunny's party. Now try 10 quick questions!" : "You finished the story. Now try 10 quick questions!"));
      end.beats = [{ who: "B", say: t.id === "p3-mul" ? "Thank you for helping my party!" : "Hooray! Thank you for helping!", bun: "bunny-yay", fx: "tada", conf: true, act: function (b) { [].forEach.call(document.querySelectorAll(".tv-meter i"), function (m) { m.classList.add("on"); }); } },
        { who: "P", say: "You're ready to practise. Let's go!", pose: "cheer" }];
      sc = STORY[t.id]().concat([yt].concat(g["How to solve"] ? [g["How to solve"]] : [], [g["Answer"], end])); }
    return sc;
  }

  /* ---------------- the player ---------------- */
  function open(root, t, X) {
    addCSS(); loadFont();
    var built = build(t, X); Object.keys(VOICE).forEach(function (k) { delete VOICE[k]; });
    var vmap = (STORY[t.id] && STORY[t.id].voice) || (window.TTVOICE || {})[t.id]; if (vmap) Object.assign(VOICE, vmap);
    var scenes = built, S = { i: 0, b: 0, playing: false, tok: 0, muted: false, done: {} }, syn = window.speechSynthesis;
    root.innerHTML = '<div class="tv"><div class="tv-top"><b>' + esc(t.name) + "</b><span>Video lesson · about " + Math.max(1, Math.round(scenes.length * 0.3)) + " min</span></div>" +
      '<div class="tv-stage">' + BG + '<div class="tv-board"></div><div class="tv-pip">' + PIP + '</div><div class="tv-bun">' + BUN + '</div><div class="tv-q">?</div><div class="tv-meter" aria-label="Stars collected"><i></i><i></i><i></i></div><div class="tv-bubble"><span class="tv-who">Panda</span><p></p></div>' +
      '<button class="tv-poster" type="button" aria-label="Play the video lesson"><i>' + ICON.play.replace("currentColor", "#1d2b53") + "</i><b>Tap to play</b></button></div>" +
      '<div class="tv-prog"><i></i></div><div class="tv-ctrl"><button class="tv-ib tv-pv" aria-label="Previous part">' + ICON.prev + '</button><button class="tv-ib tv-pp" aria-label="Play">' + ICON.play + '</button><button class="tv-ib tv-nx" aria-label="Next part">' + ICON.next + '</button><button class="tv-ib tv-mu" aria-label="Sound off">' + ICON.snd + '</button><button class="tv-ib tv-fs" aria-label="Full screen">' + ICON.full + '</button><button class="tv-go">Start practising</button></div>' +
      '<div class="tv-chap">' + scenes.map(function (s, i) { return '<button data-c="' + i + '">' + s.name + "</button>"; }).join("") + "</div></div>";
    var q = function (s) { return root.querySelector(s); }, stage = q(".tv-stage"), stBg = STORY[t.id] && STORY[t.id].bg;
    if (stBg) stage.style.setProperty("--tv-bgimg", "url(" + IMG + stBg + ".webp)");
    var board = q(".tv-board"), pip = q(".tv-pip"), cap = q(".tv-bubble p"), pp = q(".tv-pp");
    var pim = q(".tv-pip img"), bim = q(".tv-bun img"), bun = q(".tv-bun"), who = q(".tv-who"), P = { p: "", t: false, b: "", w: "P" };
    var cast = (STORY[t.id] && STORY[t.id].cast) || ["panda", "bunny"];
    pip.classList.toggle("fr", !/panda|bunny/.test(cast[0])); bun.classList.toggle("fr", !/panda|bunny/.test(cast[1]));
    function preloadCast() { cast.forEach(function (c) { ["idle", "talk", "point", "cheer", "yay", "oh"].forEach(function (st) { var im = new Image(); im.src = CIMG + art(c, st) + ".webp"; }); }); }
    draw();
    function clip(im, n) { var src = CIMG + n + ".webp"; if (im.getAttribute("src") !== src) im.setAttribute("src", src); }
    function draw() { var pt = P.t && P.w === "P", bt = P.t && P.w === "B", bs = /yay/.test(P.b) ? "yay" : /oh/.test(P.b) ? "oh" : "";
      clip(pim, art(cast[0], P.p === "cheer" || P.p === "wave" ? "cheer" : pt ? (P.p === "point" ? "point" : "talk") : "idle"));
      clip(bim, art(cast[1], bs || (P.p === "cheer" ? "yay" : P.p === "oops" ? "oh" : bt ? "talk" : "idle")));
      bun.classList.toggle("talk", bt); }
    function speaker(w) { P.w = w === "B" ? "B" : "P"; who.textContent = CH[cast[P.w === "B" ? 1 : 0]].n; who.classList.toggle("b", P.w === "B"); stage.classList.toggle("bsay", P.w === "B"); }
    function pose(p, bun) { stage.classList.toggle("think", p === "think"); P.p = p || ""; P.b = bun || ""; pip.className = "tv-pip " + (p || "") + (P.t ? " talk" : ""); draw(); }
    function talk(on) { P.t = !!on; pip.classList.toggle("talk", !!on); draw(); }
    function guard(fn) { var my = S.tok; return function () { if (my === S.tok) fn.apply(null, arguments); }; }
    function setPlay(on) { S.playing = on; pp.innerHTML = on ? ICON.pause : ICON.play; pp.setAttribute("aria-label", on ? "Pause" : "Play"); }
    function caption(text) { var words = text.split(/\s+/).filter(Boolean), pos = 0, starts = [];
      cap.innerHTML = words.map(function (w, i) { starts.push(text.indexOf(w, pos)); pos = starts[i] + w.length; return '<span class="w">' + esc(w) + "</span>"; }).join(" ");
      var spans = cap.querySelectorAll(".w"); return { n: words.length, at: function (k) { for (var i = 0; i < spans.length; i++) spans[i].className = "w" + (i < k ? " d" : i === k ? " c" : ""); }, byChar: function (ci) { var k = 0; while (k + 1 < starts.length && starts[k + 1] <= ci) k++; this.at(k); }, all: function () { this.at(spans.length); } }; }
    var AUD = null;
    function speak(text, cb) { var c = caption(text), done = false, timer = null, wt = null;
      var fin = guard(function () { if (done) return; done = true; clearInterval(wt); clearTimeout(timer); talk(false); if (AUD) { try { AUD.pause(); } catch (e) {} } c.all(); setTimeout(guard(cb), 350); });
      var tick = function (ms) { var k = 0; clearInterval(wt); wt = setInterval(guard(function () { c.at(k++); if (k > c.n) clearInterval(wt); }), ms); };
      var rec = VOICE[text];
      if (rec && !S.muted) { try { syn && syn.cancel(); } catch (e) {} if (AUD) { try { AUD.pause(); } catch (e) {} }
        var a = AUD = new Audio(IMG.replace(/stage\/$/, "voice/") + rec); a.onplaying = guard(function () { talk(true); tick(Math.max(140, a.duration * 1000 / (c.n + 1))); });
        a.onended = fin; a.onerror = guard(function () { AUD = null; delete VOICE[text]; speak(text, cb); }); timer = setTimeout(fin, 15000);
        var pr = a.play(); if (pr && pr.catch) pr.catch(guard(function () { tick(380); clearTimeout(timer); timer = setTimeout(fin, 900 + c.n * 380); })); return; }
      if (S.muted || !syn) { talk(false); tick(380); timer = setTimeout(fin, 900 + c.n * 380); return; }
      /* no robotic device voice: a line that isn't recorded yet is shown word by word while the character talks */
      if (!window.TT_DEVICE_VOICE) { talk(true); tick(360); timer = setTimeout(fin, 1100 + c.n * 360); return; }
      try { syn.cancel(); X.pickVoices(); var u = new SpeechSynthesisUtterance(text), v = X.voice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-GB"; u.rate = P.w === "B" ? 1.02 : .96; u.pitch = CH[cast[P.w === "B" ? 1 : 0]].p;
        var gotB = false; u.onstart = guard(function () { talk(true); setTimeout(guard(function () { if (!gotB) tick(330); }), 700); });
        u.onboundary = guard(function (e) { if (e.name && e.name !== "word") return; gotB = true; c.byChar(e.charIndex); });
        u.onend = fin; u.onerror = fin; syn.speak(u); talk(true); timer = setTimeout(fin, 3500 + c.n * 650); } catch (e) { tick(380); timer = setTimeout(fin, 900 + c.n * 380); } }
    function reveal(k) { [].forEach.call(board.querySelectorAll("[data-b]"), function (e) { if (+e.getAttribute("data-b") <= k) e.classList.add("on"); });
      [].forEach.call(board.querySelectorAll("[data-x]"), function (e) { if (+e.getAttribute("data-x") <= k) e.classList.add("x"); });
      [1, 2, 3, 4].forEach(function (n) { [].forEach.call(board.querySelectorAll("[data-s" + n + "]"), function (e) { if (+e.getAttribute("data-s" + n) <= k) e.classList.add("s" + n); }); }); }
    function chapters() { [].forEach.call(root.querySelectorAll(".tv-chap button"), function (b, i) { b.className = i === S.i ? "on" : S.done[i] ? "dn" : ""; }); q(".tv-prog i").style.width = (100 * (S.i + (S.b / Math.max(1, scenes[S.i].beats.length))) / scenes.length) + "%"; }
    function show(i) { S.tok++; try { syn && syn.cancel(); } catch (e) {} if (AUD) { try { AUD.pause(); } catch (e) {} } talk(false); S.i = Math.max(0, Math.min(scenes.length - 1, i)); S.b = 0; var sc = scenes[S.i];
      board.className = "tv-board" + (sc.board === "chalk" ? " chalk" : ""); board.innerHTML = '<div class="tv-scene">' + sc.html + "</div>"; pose(""); cap.textContent = ""; chapters(); wire(sc);
      if (S.playing) setTimeout(guard(step), 350); else { reveal(sc.beats.length - 1); (sc.beats || []).forEach(function (b) { if (b.act) b.act(board); }); } }
    function step() { var sc = scenes[S.i]; chapters();
      if (S.b >= sc.beats.length) { S.done[S.i] = 1; if (sc.wait) return; if (sc.end) { setPlay(false); X.reward && X.reward(); return; } return setTimeout(guard(function () { show(nextOf(S.i)); }), 500); }
      var bt = sc.beats[S.b]; reveal(S.b); speaker(bt.who); pose(bt.pose, bt.bun); fx(bt.fx, S.muted); if (bt.conf) confetti(stage); if (bt.star) star(); if (bt.act) bt.act(board);
      speak(bt.say, function () { if (bt.tap) { pose(bt.pose, bt.bun); return bt.tap(board, guard(function () { S.b++; step(); }), H); } S.b++; step(); }); }
    function star() { var m = root.querySelectorAll(".tv-meter i:not(.on)")[0]; if (m) { m.classList.add("on"); fx("ding", S.muted); } }
    function nextOf(i) { var n = i + 1; while (scenes[n] && scenes[n].ifWrong && !S.wrong) n++; return n; }
    var H = { fx: function (k) { fx(k, S.muted); }, say: function (t, w, cb) { speaker(w); speak(t, cb || function () {}); }, conf: function () { confetti(stage); }, star: star, pose: function (p, b) { pose(p, b); } };
    function wire(sc) { if (sc.wait) { var opts = board.querySelectorAll(".tv-opt"), sk = board.querySelector(".tv-skip"), answered = false;
        var after = function (txt, p, bun, w) { S.tok++; S.done[S.i] = 1; speaker(w); pose(p, bun); speak(txt, guard(function () { show(nextOf(S.i)); })); };
        [].forEach.call(opts, function (o) { o.onclick = function () { if (answered) return; answered = true; if (!S.playing) setPlay(true); var ok = +o.dataset.i === sc.wait.a; o.classList.add(ok ? "ok" : "no");
          if (!ok) opts[sc.wait.a].classList.add("ok"); [].forEach.call(opts, function (x) { x.disabled = true; }); fx(ok ? "ding" : "oops", S.muted); if (ok) confetti(stage); X.track("ttp_video_try", { topic: t.id, ok: ok });
          if (!ok && !sc.wait.free) S.wrong = true; if (ok && sc.wait.star !== false) star();
          after(ok ? (sc.wait.ok || pick(["Yes! You got it!", "Correct! Well done!", "Brilliant! That's right!"])) : (sc.wait.no || pick(["Good try! Let's work it out together.", "Nearly! Let's see how to solve it."])), ok ? "cheer" : "look", ok ? "bunny-yay" : "bunny-oh", ok ? "B" : "P"); }; });
        if (sk) sk.onclick = function () { if (!S.playing) setPlay(true); answered = true; S.wrong = true; after(sc.wait.skip || "No problem. Let's work it out together.", "point"); }; }
      [].forEach.call(board.querySelectorAll("[data-e]"), function (b) { b.onclick = function () { var e = b.dataset.e; stop(); if (e === "go") X.practise(t); else if (e === "all") X.all(); else { S.done = {}; S.wrong = false; [].forEach.call(root.querySelectorAll(".tv-meter i"), function (m) { m.classList.remove("on"); }); setPlay(true); show(0); } }; }); }
    function stop() { S.tok++; setPlay(false); try { syn && syn.cancel(); } catch (e) {} if (AUD) { try { AUD.pause(); } catch (e) {} } talk(false); }
    function play() { preloadCast(); var p = q(".tv-poster"); if (p) p.remove(); if (!S.started) { S.started = true; X.track("ttp_video_start", { topic: t.id }); try { if (syn) syn.cancel(); } catch (e) {} } setPlay(true); S.tok++; if (S.b >= scenes[S.i].beats.length) S.b = 0; setTimeout(guard(step), 150); }
    q(".tv-poster").onclick = play;
    pp.onclick = function () { if (S.playing) stop(); else play(); };
    q(".tv-pv").onclick = function () { var was = S.playing || !S.started; if (!S.started) q(".tv-poster").remove(), S.started = true; setPlay(was); show(S.i - 1); };
    q(".tv-nx").onclick = function () { var was = S.playing || !S.started; if (!S.started) q(".tv-poster").remove(), S.started = true; setPlay(was); show(S.i + 1); };
    q(".tv-mu").onclick = function (e) { S.muted = !S.muted; var b = e.currentTarget; b.innerHTML = S.muted ? ICON.mute : ICON.snd; b.setAttribute("aria-label", S.muted ? "Sound on" : "Sound off"); if (S.playing) { S.tok++; try { syn && syn.cancel(); } catch (x) {} if (AUD) { try { AUD.pause(); } catch (x) {} } talk(false); setTimeout(guard(step), 100); } };
    q(".tv-fs").onclick = function () { try { if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document); else (stage.requestFullscreen || stage.webkitRequestFullscreen).call(stage); } catch (e) {} };
    q(".tv-go").onclick = function () { stop(); X.track("ttp_video_done", { topic: t.id, scene: S.i }); X.practise(t); };
    [].forEach.call(root.querySelectorAll(".tv-chap button"), function (b) { b.onclick = function () { var was = S.playing || !S.started; var p = q(".tv-poster"); if (p) { p.remove(); S.started = true; } setPlay(was); show(+b.dataset.c); }; });
    show(0); reveal(-1); board.querySelectorAll("[data-b]").forEach(function (e) { e.classList.add("on"); });
    return { stop: stop };
  }
  window.TTPlayer = { open: open, _choices: choices };
})();
