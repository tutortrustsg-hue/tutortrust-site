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
`;

  /* ---------------- Pip the owl (original character) ---------------- */
  var PIP = '<svg viewBox="0 0 200 236" aria-hidden="true"><ellipse cx="100" cy="228" rx="56" ry="7" fill="rgba(29,43,83,.14)"/><g class="pip-body">' +
    '<path class="pip-wl" d="M44 118c-28 20-30 58-10 80 10-8 20-24 22-44z" fill="#4351d4"/>' +
    '<path class="pip-wr" d="M156 118c28 20 30 58 10 80-10-8-20-24-22-44z" fill="#4351d4"/>' +
    '<ellipse cx="78" cy="221" rx="13" ry="6" fill="#ff9f1c"/><ellipse cx="122" cy="221" rx="13" ry="6" fill="#ff9f1c"/>' +
    '<path d="M100 52c44 0 70 36 70 88 0 50-30 80-70 80s-70-30-70-80c0-52 26-88 70-88z" fill="#5b6cff"/>' +
    '<path d="M46 66l-6-30 30 20zM154 66l6-30-30 20z" fill="#5b6cff"/>' +
    '<ellipse cx="100" cy="165" rx="42" ry="46" fill="#ffe7a8"/><path d="M84 150q8 7 16 0q8 7 16 0M78 170q11 8 22 0q11 8 22 0M86 190q7 6 14 0q7 6 14 0" fill="none" stroke="#f2c96a" stroke-width="3" stroke-linecap="round"/>' +
    '<circle cx="72" cy="112" r="27" fill="#fff"/><circle cx="128" cy="112" r="27" fill="#fff"/>' +
    '<g class="pip-eyes"><circle cx="76" cy="114" r="12" fill="#1d2b53"/><circle cx="132" cy="114" r="12" fill="#1d2b53"/><circle cx="80" cy="109" r="4" fill="#fff"/><circle cx="136" cy="109" r="4" fill="#fff"/></g>' +
    '<ellipse class="pip-lid" cx="72" cy="112" rx="28" ry="28" fill="#5b6cff"/><ellipse class="pip-lid" cx="128" cy="112" rx="28" ry="28" fill="#5b6cff"/>' +
    '<circle cx="58" cy="142" r="8" fill="#ff8fb1" opacity=".55"/><circle cx="142" cy="142" r="8" fill="#ff8fb1" opacity=".55"/>' +
    '<path d="M88 132h24l-12 13z" fill="#ff9f1c"/><path class="pip-jaw" d="M92 144h16l-8 7z" fill="#f07f00"/>' +
    '<path d="M100 26l46 16-46 16-46-16z" fill="#1d2b53"/><rect x="80" y="42" width="40" height="14" rx="3" fill="#1d2b53"/><g class="pip-tassel"><path d="M138 44v22" stroke="#f2b705" stroke-width="4" stroke-linecap="round"/><circle cx="138" cy="69" r="5" fill="#f2b705"/></g>' +
    "</g></svg>";
  var BG = '<svg class="tv-bg" viewBox="0 0 960 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
    '<g transform="translate(870 70)"><g class="tv-sunr">' + Array.from({ length: 12 }, function (_, i) { return '<rect x="-4" y="-62" width="8" height="18" rx="4" fill="#ffd45c" transform="rotate(' + i * 30 + ')"/>'; }).join("") + '</g><circle r="34" fill="#ffd45c"/></g>' +
    '<g class="tv-cl"><ellipse cx="0" cy="90" rx="60" ry="22" fill="#fff" opacity=".9"/><ellipse cx="35" cy="76" rx="38" ry="24" fill="#fff" opacity=".9"/></g>' +
    '<g class="tv-cl tv-cl2"><ellipse cx="0" cy="190" rx="48" ry="16" fill="#fff" opacity=".8"/><ellipse cx="26" cy="180" rx="28" ry="18" fill="#fff" opacity=".8"/></g>' +
    '<g class="tv-cl tv-cl3"><ellipse cx="0" cy="40" rx="40" ry="14" fill="#fff" opacity=".85"/><ellipse cx="22" cy="31" rx="24" ry="15" fill="#fff" opacity=".85"/></g>' +
    '<path d="M0 520q180-70 360-20t360-10 240 0V600H0z" fill="#9fdc8c"/><path d="M0 560q220-50 480-10t480-30V600H0z" fill="#7fcf74"/>' +
    '<g fill="#5fb85a"><circle cx="70" cy="545" r="16"/><circle cx="92" cy="540" r="20"/><circle cx="890" cy="548" r="18"/><circle cx="912" cy="540" r="14"/></g></svg>';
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

  /* ---------------- the scenes of one lesson ---------------- */
  function build(t, X) {
    var L = X.LEARN[t.id], ex = X.G[t.id].g(1), sc = [], idea = sentences(L[0]), oops = sentences(L[1]);
    var hi = pick(["Hi there! I'm Pip.", "Hello, friend! It's me, Pip.", "Hey! Pip here. Ready to learn?"]);
    var li = 0, title = t.name.split(" ").map(function (w) { return '<span style="white-space:nowrap;animation:none">' + w.split("").map(function (ch) { return '<span style="animation-delay:' + (li++ * 0.04).toFixed(2) + 's">' + esc(ch) + "</span>"; }).join("") + "</span>"; }).join(" ");
    sc.push({ name: "Hello", html: '<div class="tv-ttl"><small>' + esc(X.levelName) + " " + esc(X.subjectName) + "</small><h3>" + title + "</h3><p>A short lesson with Pip</p></div>",
      beats: [{ say: hi, pose: "wave", fx: "tada" }, { say: "Today, we're learning about " + t.name.toLowerCase().replace(/^p\d /, "") + ". Let's go!", pose: "look" }] });
    while (idea.length > 3) { idea[idea.length - 2] += " " + idea.pop(); }
    var COL = ["#ff7a59", "#2fbf9b", "#7c5cff"];
    sc.push({ name: "Big idea", html: '<div><p class="tv-h">The big idea</p>' + idea.map(function (s, i) { return '<div class="tv-card a-left" data-b="' + i + '"><i style="background:' + COL[i] + '">' + (i + 1) + "</i><span>" + esc(s) + "</span></div>"; }).join("") + "</div>",
      beats: idea.map(function (s, i) { return { say: s, pose: i % 2 ? "look" : "point", fx: "pop" }; }) });
    var v = VIZ[t.id] && VIZ[t.id]();
    if (v) sc.push({ name: "See it", html: '<svg class="tv-viz" viewBox="0 0 600 340">' + v.svg + "</svg>", beats: v.beats.map(function (s, i) { return { say: s, pose: i === v.beats.length - 1 ? "cheer" : i % 2 ? "look" : "point", fx: "pop" }; }) });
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
    return sc;
  }

  /* ---------------- the player ---------------- */
  function open(root, t, X) {
    addCSS(); loadFont();
    var scenes = build(t, X), S = { i: 0, b: 0, playing: false, tok: 0, muted: false, done: {} }, syn = window.speechSynthesis;
    root.innerHTML = '<div class="tv"><div class="tv-top"><b>' + esc(t.name) + "</b><span>Video lesson · about " + Math.max(1, Math.round(scenes.length * 0.3)) + " min</span></div>" +
      '<div class="tv-stage">' + BG + '<div class="tv-board"></div><div class="tv-pip">' + PIP + '</div><div class="tv-q">?</div><div class="tv-bubble"><p></p></div>' +
      '<button class="tv-poster" type="button" aria-label="Play the video lesson"><i>' + ICON.play.replace("currentColor", "#1d2b53") + "</i><b>Tap to play</b></button></div>" +
      '<div class="tv-prog"><i></i></div><div class="tv-ctrl"><button class="tv-ib tv-pv" aria-label="Previous part">' + ICON.prev + '</button><button class="tv-ib tv-pp" aria-label="Play">' + ICON.play + '</button><button class="tv-ib tv-nx" aria-label="Next part">' + ICON.next + '</button><button class="tv-ib tv-mu" aria-label="Sound off">' + ICON.snd + '</button><button class="tv-ib tv-fs" aria-label="Full screen">' + ICON.full + '</button><button class="tv-go">Start practising</button></div>' +
      '<div class="tv-chap">' + scenes.map(function (s, i) { return '<button data-c="' + i + '">' + s.name + "</button>"; }).join("") + "</div></div>";
    var q = function (s) { return root.querySelector(s); }, stage = q(".tv-stage"), board = q(".tv-board"), pip = q(".tv-pip"), cap = q(".tv-bubble p"), pp = q(".tv-pp");
    function pose(p) { stage.classList.toggle("think", p === "think"); pip.className = "tv-pip " + (p || "") + (pip.classList.contains("talk") ? " talk" : ""); }
    function talk(on) { pip.classList.toggle("talk", !!on); }
    function guard(fn) { var my = S.tok; return function () { if (my === S.tok) fn.apply(null, arguments); }; }
    function setPlay(on) { S.playing = on; pp.innerHTML = on ? ICON.pause : ICON.play; pp.setAttribute("aria-label", on ? "Pause" : "Play"); }
    function caption(text) { var words = text.split(/\s+/).filter(Boolean), pos = 0, starts = [];
      cap.innerHTML = words.map(function (w, i) { starts.push(text.indexOf(w, pos)); pos = starts[i] + w.length; return '<span class="w">' + esc(w) + "</span>"; }).join(" ");
      var spans = cap.querySelectorAll(".w"); return { n: words.length, at: function (k) { for (var i = 0; i < spans.length; i++) spans[i].className = "w" + (i < k ? " d" : i === k ? " c" : ""); }, byChar: function (ci) { var k = 0; while (k + 1 < starts.length && starts[k + 1] <= ci) k++; this.at(k); }, all: function () { this.at(spans.length); } }; }
    function speak(text, cb) { var c = caption(text), done = false, timer = null, wt = null;
      var fin = guard(function () { if (done) return; done = true; clearInterval(wt); clearTimeout(timer); talk(false); c.all(); setTimeout(guard(cb), 450); });
      var tick = function (ms) { var k = 0; clearInterval(wt); wt = setInterval(guard(function () { c.at(k++); if (k > c.n) clearInterval(wt); }), ms); };
      if (S.muted || !syn) { talk(false); tick(380); timer = setTimeout(fin, 900 + c.n * 380); return; }
      try { syn.cancel(); X.pickVoices(); var u = new SpeechSynthesisUtterance(text), v = X.voice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-GB"; u.rate = .96; u.pitch = 1.12;
        var gotB = false; u.onstart = guard(function () { talk(true); setTimeout(guard(function () { if (!gotB) tick(330); }), 700); });
        u.onboundary = guard(function (e) { if (e.name && e.name !== "word") return; gotB = true; c.byChar(e.charIndex); });
        u.onend = fin; u.onerror = fin; syn.speak(u); talk(true); timer = setTimeout(fin, 3500 + c.n * 650); } catch (e) { tick(380); timer = setTimeout(fin, 900 + c.n * 380); } }
    function reveal(k) { [].forEach.call(board.querySelectorAll("[data-b]"), function (e) { if (+e.getAttribute("data-b") <= k) e.classList.add("on"); });
      [].forEach.call(board.querySelectorAll("[data-x]"), function (e) { if (+e.getAttribute("data-x") <= k) e.classList.add("x"); });
      [1, 2, 3, 4].forEach(function (n) { [].forEach.call(board.querySelectorAll("[data-s" + n + "]"), function (e) { if (+e.getAttribute("data-s" + n) <= k) e.classList.add("s" + n); }); }); }
    function chapters() { [].forEach.call(root.querySelectorAll(".tv-chap button"), function (b, i) { b.className = i === S.i ? "on" : S.done[i] ? "dn" : ""; }); q(".tv-prog i").style.width = (100 * (S.i + (S.b / Math.max(1, scenes[S.i].beats.length))) / scenes.length) + "%"; }
    function show(i) { S.tok++; try { syn && syn.cancel(); } catch (e) {} talk(false); S.i = Math.max(0, Math.min(scenes.length - 1, i)); S.b = 0; var sc = scenes[S.i];
      board.className = "tv-board" + (sc.board === "chalk" ? " chalk" : ""); board.innerHTML = '<div class="tv-scene">' + sc.html + "</div>"; pose(""); cap.textContent = ""; chapters(); wire(sc);
      if (S.playing) setTimeout(guard(step), 350); else { reveal(sc.beats.length - 1); (sc.beats || []).forEach(function (b) { if (b.act) b.act(board); }); } }
    function step() { var sc = scenes[S.i]; chapters();
      if (S.b >= sc.beats.length) { S.done[S.i] = 1; if (sc.wait) return; if (sc.end) { setPlay(false); X.reward && X.reward(); return; } return setTimeout(guard(function () { show(S.i + 1); }), 500); }
      var bt = sc.beats[S.b]; reveal(S.b); pose(bt.pose); fx(bt.fx, S.muted); if (bt.conf) confetti(stage); if (bt.act) bt.act(board);
      speak(bt.say, function () { S.b++; step(); }); }
    function wire(sc) { if (sc.wait) { var opts = board.querySelectorAll(".tv-opt"), sk = board.querySelector(".tv-skip"), answered = false;
        var after = function (txt, p) { S.tok++; S.done[S.i] = 1; pose(p); speak(txt, guard(function () { show(S.i + 1); })); };
        [].forEach.call(opts, function (o) { o.onclick = function () { if (answered) return; answered = true; if (!S.playing) setPlay(true); var ok = +o.dataset.i === sc.wait.a; o.classList.add(ok ? "ok" : "no");
          if (!ok) opts[sc.wait.a].classList.add("ok"); [].forEach.call(opts, function (x) { x.disabled = true; }); fx(ok ? "ding" : "oops", S.muted); if (ok) confetti(stage); X.track("ttp_video_try", { topic: t.id, ok: ok });
          after(ok ? pick(["Yes! You got it!", "Correct! Well done!", "Brilliant! That's right!"]) + " Let's see how it works." : pick(["Good try! Let's work it out together.", "Nearly! Let's see how to solve it.", "Not quite, but that's okay. Let's work it out."]), ok ? "cheer" : "look"); }; });
        sk.onclick = function () { if (!S.playing) setPlay(true); answered = true; after("No problem. Let's work it out together.", "point"); }; }
      [].forEach.call(board.querySelectorAll("[data-e]"), function (b) { b.onclick = function () { var e = b.dataset.e; stop(); if (e === "go") X.practise(t); else if (e === "all") X.all(); else { S.done = {}; setPlay(true); show(0); } }; }); }
    function stop() { S.tok++; setPlay(false); try { syn && syn.cancel(); } catch (e) {} talk(false); }
    function play() { var p = q(".tv-poster"); if (p) p.remove(); if (!S.started) { S.started = true; X.track("ttp_video_start", { topic: t.id }); try { if (syn) syn.cancel(); } catch (e) {} } setPlay(true); S.tok++; if (S.b >= scenes[S.i].beats.length) S.b = 0; setTimeout(guard(step), 150); }
    q(".tv-poster").onclick = play;
    pp.onclick = function () { if (S.playing) stop(); else play(); };
    q(".tv-pv").onclick = function () { var was = S.playing || !S.started; if (!S.started) q(".tv-poster").remove(), S.started = true; setPlay(was); show(S.i - 1); };
    q(".tv-nx").onclick = function () { var was = S.playing || !S.started; if (!S.started) q(".tv-poster").remove(), S.started = true; setPlay(was); show(S.i + 1); };
    q(".tv-mu").onclick = function (e) { S.muted = !S.muted; var b = e.currentTarget; b.innerHTML = S.muted ? ICON.mute : ICON.snd; b.setAttribute("aria-label", S.muted ? "Sound on" : "Sound off"); if (S.playing) { S.tok++; try { syn && syn.cancel(); } catch (x) {} talk(false); setTimeout(guard(step), 100); } };
    q(".tv-fs").onclick = function () { try { if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document); else (stage.requestFullscreen || stage.webkitRequestFullscreen).call(stage); } catch (e) {} };
    q(".tv-go").onclick = function () { stop(); X.track("ttp_video_done", { topic: t.id, scene: S.i }); X.practise(t); };
    [].forEach.call(root.querySelectorAll(".tv-chap button"), function (b) { b.onclick = function () { var was = S.playing || !S.started; var p = q(".tv-poster"); if (p) { p.remove(); S.started = true; } setPlay(was); show(+b.dataset.c); }; });
    show(0); reveal(-1); board.querySelectorAll("[data-b]").forEach(function (e) { e.classList.add("on"); });
    return { stop: stop };
  }
  window.TTPlayer = { open: open, _choices: choices };
})();
