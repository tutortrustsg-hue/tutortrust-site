/* Per-subject look for the game screen: scenery behind the game and colour overrides. */
const rnd = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const stars = (() => { const r = rnd(7); let s = ""; for (let i = 0; i < 46; i++) s += `<circle cx="${(r() * 160).toFixed(1)}" cy="${(r() * 70).toFixed(1)}" r="${(0.25 + r() * 0.6).toFixed(2)}" fill="#fff" opacity="${(0.5 + r() * 0.5).toFixed(2)}"/>`; return s; })();
module.exports = {
  english: {
    css: "",
    svg: `<path d="M20 70a60 60 0 0 1 120 0" stroke="#ff6b5b" stroke-width="1.6" fill="none" opacity=".35"/><path d="M23 70a57 57 0 0 1 114 0" stroke="#ffd23f" stroke-width="1.6" fill="none" opacity=".35"/><path d="M26 70a54 54 0 0 1 108 0" stroke="#4c8dff" stroke-width="1.6" fill="none" opacity=".3"/>
      <g fill="#fff" opacity=".9"><ellipse cx="22" cy="16" rx="12" ry="5"/><ellipse cx="30" cy="13" rx="8" ry="5"/><ellipse cx="128" cy="22" rx="14" ry="5"/><ellipse cx="137" cy="19" rx="8" ry="5"/></g>
      <circle cx="146" cy="8" r="7" fill="#ffd23f"/>
      <path d="M0 82 Q40 70 80 80 T160 76 V100 H0Z" fill="#7fdc8f"/>
      <path d="M0 88 Q50 80 100 88 T160 86 V100 H0Z" fill="#3ccf6e"/>
      <g fill="#ff6b8b"><circle cx="12" cy="90" r="1.2"/><circle cx="34" cy="86" r="1.2"/><circle cx="70" cy="91" r="1.2"/><circle cx="118" cy="89" r="1.2"/><circle cx="150" cy="92" r="1.2"/></g>
      <g fill="#ffd23f"><circle cx="22" cy="93" r="1"/><circle cx="96" cy="94" r="1"/><circle cx="136" cy="93" r="1"/></g>`,
  },
  maths: {
    /* soft 3D look, like the P1 Maths story videos: a Pixar-style set per chapter (--bgimg), sharp 3D characters and
       objects, frosted-glass panels and clay tiles, so every part of the screen belongs to the same world */
    css: `.theme-maths{--sky:#cfe6f6;--sky2:#eef7ff;--grass:#7c5cff;--coral:#ff6a3d;--ink:#2b2a55;font-family:Fredoka,system-ui,sans-serif}
.theme-maths.game{background:var(--bgimg,linear-gradient(#cfe6f6,#eef7ff)) center/cover;box-shadow:none}
.theme-maths .scenery{display:none}
.theme-maths .stage::before{content:"";position:absolute;inset:0;background:radial-gradient(120% 80% at 70% 20%,rgba(255,255,255,.28),transparent 60%),linear-gradient(180deg,rgba(255,250,240,.10),rgba(40,30,80,.14));backdrop-filter:blur(1.5px);-webkit-backdrop-filter:blur(1.5px);pointer-events:none}
.theme-maths .stage{bottom:58px}
/* frosted glass everywhere */
.theme-maths .bar{height:58px;background:rgba(255,255,255,.55);backdrop-filter:blur(14px) saturate(1.3);-webkit-backdrop-filter:blur(14px) saturate(1.3);box-shadow:0 -1px 0 rgba(255,255,255,.8),0 -10px 30px rgba(46,36,110,.12)}
.theme-maths .bar button{background:rgba(255,255,255,.9);color:#2b2a55;border-radius:99px;box-shadow:0 3px 0 #d6daf0,0 6px 14px rgba(46,36,110,.14);font-weight:700}
.theme-maths .total{color:#2b2a55;background:rgba(255,255,255,.9);border-radius:99px;padding:6px 14px;box-shadow:0 3px 0 #d6daf0}
.theme-maths .hud span{background:rgba(255,255,255,.72);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:#2b2a55;box-shadow:0 4px 14px rgba(46,36,110,.14)}
.theme-maths .bubble,.theme-maths .hint,.theme-maths .eqn{background:rgba(255,255,255,.82);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);color:#2b2a55;border-radius:26px;box-shadow:0 2px 0 #fff inset,0 10px 28px rgba(46,36,110,.18)}
.theme-maths .bubble b,.theme-maths .eqn b{color:#ff6a3d}
.theme-maths .big{color:#2b2a55;font-weight:700;letter-spacing:.5px;text-shadow:0 2px 0 #fff,0 10px 26px rgba(255,255,255,.9);background:rgba(255,255,255,.6);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-radius:99px;padding:6px 26px;box-shadow:0 10px 28px rgba(46,36,110,.16)}
.theme-maths .lv,.theme-maths .card,.theme-maths .seg,.theme-maths .recap div,.theme-maths .rv,.theme-maths .tc,.theme-maths .item,.theme-maths .joinbox .grp{background:linear-gradient(160deg,rgba(255,255,255,.95),rgba(240,242,255,.86));backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 2px 0 #fff inset,0 6px 0 #d3d8f0,0 14px 26px rgba(46,36,110,.18);border-radius:24px;color:#2b2a55}
.theme-maths .seg.locked{background:rgba(255,255,255,.6)}
.theme-maths .seg.go,.theme-maths .lv.next{box-shadow:0 2px 0 #fff inset,0 6px 0 #d3d8f0,0 0 0 5px #ffd25a,0 14px 26px rgba(46,36,110,.2)}
.theme-maths .seg.done{box-shadow:0 2px 0 #fff inset,0 6px 0 #d3d8f0,0 0 0 5px #4fd18b,0 14px 26px rgba(46,36,110,.2)}
.theme-maths .tc.on,.theme-maths .rv.on{background:linear-gradient(160deg,#fff4c2,#ffd25a)}
.theme-maths .btn{background:linear-gradient(#ff9a6e,#ff6a3d);box-shadow:0 2px 0 rgba(255,255,255,.5) inset,0 7px 0 #d9502c,0 14px 24px rgba(255,106,61,.35);border-radius:99px}
.theme-maths .btn.sm{font-size:clamp(16px,2.4vw,22px);padding:8px 18px}.theme-maths .btn.alt{background:linear-gradient(#8fb8ff,#4f7df0);box-shadow:0 7px 0 #3459c0,0 14px 24px rgba(79,125,240,.3)}
/* sharp 3D characters with real proportions */
.theme-maths .pip{width:clamp(110px,17vw,190px);height:auto;filter:drop-shadow(0 14px 14px rgba(40,30,80,.28));cursor:pointer}
.theme-maths .pip.hop,.theme-maths .bunbud.hop{animation:hop .7s cubic-bezier(.3,1.6,.5,1)}
.theme-maths .bunbud{position:absolute;left:1%;bottom:58px;width:clamp(70px,11%,128px);height:auto;z-index:4;filter:drop-shadow(0 10px 12px rgba(40,30,80,.28));cursor:pointer;animation:breathe 3.2s ease-in-out infinite;transform-origin:50% 100%}
.theme-maths .walker .pip{width:100%}.theme-maths .nline .hopper{width:clamp(52px,7.6vw,78px)}
@keyframes hop{40%{transform:translateY(-22%) scale(1.04,.98)}70%{transform:translateY(0) scale(1.04,.94)}}
@keyframes breathe{50%{transform:scaleY(1.02)}}
/* 3D objects and clay tiles */
.theme-maths .obj{width:100%;height:100%;object-fit:contain;display:block;filter:drop-shadow(0 6px 6px rgba(40,30,80,.22));pointer-events:none}
.theme-maths .icons span{width:clamp(30px,4.8vw,48px);aspect-ratio:1}
.theme-maths .tc{padding:8px}.theme-maths .tc .obj{transition:transform .25s cubic-bezier(.3,1.6,.5,1)}.theme-maths .tc.on .obj{transform:scale(1.12) rotate(-6deg)}
.theme-maths .tc b{background:#ff6a3d;box-shadow:0 3px 8px rgba(255,106,61,.4)}
.theme-maths .ncard{display:grid;place-items:center;width:100%;aspect-ratio:1.1;border-radius:22%;font:700 clamp(30px,5vw,52px)/1 Fredoka,sans-serif;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.15);background:radial-gradient(circle at 32% 24%,rgba(255,255,255,.55),transparent 42%),var(--c);box-shadow:inset 0 -7px 0 rgba(0,0,0,.14),0 8px 16px rgba(40,30,80,.2)}
.theme-maths .ncard.sm{font-size:clamp(20px,3.4vw,34px)}.theme-maths .ncard.xs{font-size:clamp(13px,2vw,20px)}
.theme-maths .lv .ncard{width:clamp(54px,9vw,84px)}
.theme-maths .lv .obj,.theme-maths .lv svg{width:clamp(54px,9vw,84px);height:clamp(54px,9vw,84px)}
.theme-maths .balloon .b{border-radius:50% 50% 47% 47%;background:radial-gradient(circle at 32% 26%,rgba(255,255,255,.75),rgba(255,255,255,0) 30%),radial-gradient(circle at 60% 70%,rgba(0,0,0,.18),transparent 60%),var(--bc,#ff6b5b)!important;box-shadow:0 14px 24px rgba(40,30,80,.22);text-shadow:0 2px 0 rgba(0,0,0,.18);font-family:Fredoka,sans-serif}
.theme-maths .balloon i{background:rgba(255,255,255,.85);width:2px}
.theme-maths .track{height:10px;border-radius:6px;background:linear-gradient(#b98552,#8a5a2c);box-shadow:0 12px 0 -3px rgba(80,50,20,.35),0 14px 20px rgba(40,30,80,.2)}
.theme-maths .train{top:auto;bottom:calc(54% + 12px)}.theme-maths .engine.bus{width:clamp(100px,14vw,150px);margin-bottom:-16px;filter:drop-shadow(0 10px 10px rgba(40,30,80,.25));transform:scaleX(-1)}
.theme-maths .car{border-radius:20px;background:radial-gradient(circle at 30% 22%,rgba(255,255,255,.5),transparent 40%),linear-gradient(#ff8a73,#f0573f);box-shadow:inset 0 -8px 0 rgba(0,0,0,.14),0 10px 18px rgba(40,30,80,.2);font-family:Fredoka,sans-serif}
.theme-maths .car::after{background:radial-gradient(circle,#3b3a66 52%,#8b8fb8 56%,transparent 60%) 0 0/50% 100% repeat-x}
.theme-maths .yard .car{background:radial-gradient(circle at 30% 22%,rgba(255,255,255,.65),transparent 42%),linear-gradient(#ffe38a,#f7b928);color:#2b2a55}
.theme-maths .car.gap{background:rgba(255,255,255,.45);backdrop-filter:blur(8px);outline:4px dashed #fff}
.theme-maths .car.gap.filled{background:radial-gradient(circle at 30% 22%,rgba(255,255,255,.5),transparent 40%),linear-gradient(#7ee0a4,#2fb86a);outline:0}
.theme-maths .belt{height:22px;border-radius:12px;background:repeating-linear-gradient(90deg,#5b5a8a 0 22px,#7472a6 22px 44px);box-shadow:inset 0 3px 0 rgba(255,255,255,.3),0 10px 18px rgba(40,30,80,.22)}
.theme-maths .bigcat{width:clamp(110px,17vw,190px);filter:drop-shadow(0 12px 12px rgba(40,30,80,.28))}.theme-maths .bigcat img{width:100%;height:auto;display:block}
.theme-maths .item{padding:8px}.theme-maths .item .obj{aspect-ratio:1}
.theme-maths .item.bad{background:rgba(220,222,236,.9)}
.theme-maths .river{left:26%;right:26%;top:56%;border-radius:40px 40px 0 0;background:linear-gradient(#7fd0ff,#2f8fe0);box-shadow:inset 0 10px 18px rgba(255,255,255,.35)}
.theme-maths .bank{top:56%;background:linear-gradient(#9be38e,#58c26a);box-shadow:inset 0 8px 0 rgba(255,255,255,.35),0 -6px 18px rgba(40,30,80,.12);width:26%}
.theme-maths .bank.l{border-radius:0 30px 0 0}.theme-maths .bank.r{border-radius:30px 0 0 0}
.theme-maths .slots{left:26%;right:26%;top:calc(56% - 8px)}.theme-maths .walker{top:calc(56% - clamp(96px,15vw,150px));width:clamp(64px,10vw,104px)}
.theme-maths .slots span{border-color:rgba(255,255,255,.75);font-family:Fredoka,sans-serif}
.theme-maths .slots span.on{background:linear-gradient(#e1aa6c,#b97c42);box-shadow:inset 0 -6px 0 rgba(0,0,0,.18),0 6px 12px rgba(40,30,80,.2);border-radius:14px}
.theme-maths .plank{border-radius:18px;background:radial-gradient(circle at 30% 22%,rgba(255,255,255,.65),transparent 42%),linear-gradient(#ffe38a,#f7b928);box-shadow:inset 0 -6px 0 rgba(0,0,0,.12),0 10px 18px rgba(40,30,80,.2);color:#2b2a55;font-family:Fredoka,sans-serif}
.theme-maths .nline{background:rgba(255,255,255,.6);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-radius:22px;box-shadow:0 10px 24px rgba(46,36,110,.16)}
.theme-maths .nb{border-radius:14px;background:linear-gradient(#fff,#eef0fb);box-shadow:0 3px 0 #d3d8f0;color:#2b2a55}.theme-maths .nb.on{background:linear-gradient(#fff1b8,#ffd25a)}
.theme-maths .bignum{color:#ff6a3d;text-shadow:0 3px 0 #fff,0 10px 24px rgba(255,255,255,.9)}
.theme-maths .joinbox.joined .grp{background:linear-gradient(160deg,#fff4c2,#ffd25a)}
.theme-maths .joinbox .plus-s{color:#2b2a55;text-shadow:0 2px 0 #fff}
/* new lesson pieces: pictures, coins, clocks, lengths, line-ups, tens */
.cpic{max-width:min(90%,520px)}.tapcount.row{flex-wrap:nowrap;gap:2px}.tapcount.row .tc{width:clamp(40px,6.4vw,62px)}
.coins{display:flex;flex-wrap:wrap;justify-content:center;gap:4px;max-width:100%}.coins span{width:clamp(36px,6vw,58px)}.coins svg{width:100%;height:auto;display:block}.coins svg.note{width:180%}
.coin,.note,.clock{width:100%;height:auto;display:block}
.shop{display:flex;align-items:center;gap:clamp(12px,3vw,30px)}.goods{position:relative;width:clamp(90px,14vw,140px)}
.tagp{position:absolute;right:-18px;top:-6px;background:#ff6a3d;color:#fff;font:700 clamp(16px,2.4vw,22px) Fredoka,sans-serif;border-radius:12px;padding:2px 10px;transform:rotate(8deg);box-shadow:0 4px 10px rgba(255,106,61,.4)}
.tray{min-width:clamp(140px,26vw,260px);min-height:clamp(70px,11vw,100px);display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:4px;padding:8px;border-radius:24px;background:rgba(255,255,255,.55);border:3px dashed rgba(255,255,255,.9)}
.tray span{width:clamp(34px,5vw,50px);animation:pop .3s}.tray svg.note{width:200%}
.purse{display:flex;gap:clamp(8px,2vw,18px);justify-content:center}.pc{border:0;background:none;padding:0;width:clamp(58px,9vw,88px);cursor:pointer;animation:pop .4s backwards}.pc:active{transform:scale(.92)}
.setc{display:flex;align-items:center;gap:clamp(14px,3vw,32px)}.cface{width:clamp(130px,22vw,210px)}.cbtns{display:grid;gap:12px}
.len{--u:clamp(22px,3.4vw,34px);position:relative;display:inline-grid;gap:4px;justify-items:start}.lstick{display:block;height:clamp(12px,2vw,20px);width:calc(var(--n)*var(--u));border-radius:10px;background:linear-gradient(#ffcf7a,#e09a3a);box-shadow:inset 0 -4px 0 rgba(0,0,0,.12),0 6px 10px rgba(40,30,80,.18)}
.lclips{display:flex}.lclips img{width:var(--u);height:auto}
.rlen,.rcoin,.rclk{display:grid;place-items:center;min-height:clamp(40px,7vw,70px)}.rcoin svg,.rclk svg{width:clamp(44px,7vw,70px)}.rlen .lstick{height:10px}
.item .num.ord{font-size:clamp(26px,4vw,40px);color:#2b2a55}.theme-maths .card .coins span{width:clamp(48px,8vw,78px)}.theme-maths .card.wide{width:clamp(200px,40vw,420px)}.theme-maths .card .lineup span{width:clamp(40px,5.6vw,62px)}
.theme-maths .backbtn{left:clamp(86px,13%,150px);background:rgba(255,255,255,.85);box-shadow:0 4px 12px rgba(46,36,110,.18)}
.lineup{display:flex;align-items:flex-end;justify-content:center;gap:clamp(2px,1vw,10px)}.lineup span,.lineup button{position:relative;width:clamp(44px,7.6vw,80px);border:0;background:none;padding:0}
.lineup .fri{width:100%;height:auto;display:block;filter:drop-shadow(0 8px 8px rgba(40,30,80,.25))}
.lineup button{cursor:pointer}.lineup button b{position:absolute;left:50%;bottom:-6px;transform:translateX(-50%);background:#fff;color:#2b2a55;border-radius:99px;padding:0 8px;font:700 clamp(12px,1.8vw,16px) Fredoka,sans-serif;visibility:hidden;white-space:nowrap}
.lineup button.on b{visibility:visible;background:#ffd25a}.lineup button.on .fri{transform:translateY(-10px);transition:transform .3s}
.lineup span.mark::after{content:"";position:absolute;left:50%;top:-22px;border:10px solid transparent;border-top:14px solid #ff6a3d;transform:translateX(-50%)}
.tens{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:center;gap:4px;max-width:min(96%,640px)}.tens .tb,.tens span.tb{width:clamp(44px,7vw,70px)}.tens .to,.tens span.to{width:clamp(14px,2.2vw,22px)}
.tens span.to img{transform:rotate(90deg) scale(2.6);transform-origin:center}.tens span{display:block}
.tens.big button{border:0;background:rgba(255,255,255,.75);border-radius:16px;padding:6px;cursor:pointer;box-shadow:0 4px 0 #d3d8f0}.tens.big button.tb{width:clamp(70px,11vw,110px)}.tens.big button.to{width:clamp(30px,4.6vw,46px);height:clamp(70px,10vw,100px)}
.tens.big button.to img{transform:rotate(90deg) scale(2.2)}.tens.big button.on{background:linear-gradient(#fff1b8,#ffd25a)}
.item .clock,.car .clock,.plank .clock,.slots span .clock{width:84%}.car .coin,.plank .coin,.slots .coin,.item .coin{width:80%}.plank .note,.slots .note,.item .note{width:92%}
.card .len{transform:none}`,
    svg: ``,
  },
  science: {
    css: `.theme-science{--sky:#7fd8a6;--sky2:#e6fad2;--grass:#2f9e55}
.theme-science .pip path[d^="M36 24"]{fill:#2f9e55}`,
    svg: `<g fill="#fff" opacity=".7"><ellipse cx="80" cy="14" rx="14" ry="4"/><ellipse cx="88" cy="11" rx="8" ry="4"/></g>
      <path d="M0 0c22 4 34 18 30 34-14-2-28-16-30-34z" fill="#2f9e55"/><path d="M0 0c10 10 20 20 30 34" stroke="#1f7a40" stroke-width=".8" fill="none"/>
      <path d="M0 18c16-2 26 8 24 20-12 0-22-8-24-20z" fill="#47c06e"/>
      <path d="M160 0c-24 6-34 22-28 38 14-4 26-18 28-38z" fill="#2f9e55"/><path d="M160 0c-10 12-20 24-28 38" stroke="#1f7a40" stroke-width=".8" fill="none"/>
      <path d="M112 0q2 18-6 30" stroke="#3ccf6e" stroke-width="1.4" fill="none"/><circle cx="106" cy="30" r="2" fill="#3ccf6e"/>
      <g transform="translate(58 28)"><path d="M0 0q-6-6-8 0t8 2q6-8 8-2t-8 0z" fill="#ff9f2e"/><path d="M0 -2v5" stroke="#1d2b53" stroke-width=".7"/></g>
      <path d="M0 82 Q40 70 80 80 T160 76 V100 H0Z" fill="#47c06e"/>
      <path d="M0 88 Q50 80 100 88 T160 86 V100 H0Z" fill="#2f9e55"/>
      <g><path d="M18 88v-4" stroke="#fff" stroke-width="1.4"/><path d="M14 84a4 3 0 0 1 8 0z" fill="#ff4b4b"/><circle cx="17" cy="82.6" r=".6" fill="#fff"/>
      <path d="M140 90v-4" stroke="#fff" stroke-width="1.4"/><path d="M136 86a4 3 0 0 1 8 0z" fill="#ff4b4b"/><circle cx="141" cy="84.6" r=".6" fill="#fff"/></g>`,
  },
  chinese: {
    css: `.theme-chinese{--sky:#ff8a5c;--sky2:#ffe2aa;--grass:#e39a3a;--coral:#d62828}
.theme-chinese .pip path[d^="M36 24"]{fill:#d62828}
.theme-chinese .bank{box-shadow:inset 0 10px 0 #c97f22}
.theme-chinese .btn{box-shadow:0 7px 0 #8a1c1c}`,
    svg: `<path d="M0 6 Q80 14 160 6" stroke="#8a1c1c" stroke-width=".8" fill="none"/>
      ${[[18, 7.6], [52, 10.6], [108, 10.6], [142, 7.6]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M0 0v3" stroke="#8a1c1c" stroke-width=".6"/><rect x="-2.6" y="3" width="5.2" height="1.4" rx=".4" fill="#ffd23f"/><ellipse cy="9.5" rx="6" ry="5.4" fill="#d62828"/><path d="M-3 5q-1.6 4.5 0 9M3 5q1.6 4.5 0 9M0 4.2v10.6" stroke="#ff6b5b" stroke-width=".5" fill="none"/><rect x="-2.6" y="14.4" width="5.2" height="1.4" rx=".4" fill="#ffd23f"/><path d="M0 15.8v4" stroke="#ffd23f" stroke-width=".8"/></g>`).join("")}
      <path d="M0 30q10-4 18 2" stroke="#7a4a1e" stroke-width="1" fill="none"/><g fill="#ffb3c6"><circle cx="6" cy="29" r="1.5"/><circle cx="12" cy="28.6" r="1.5"/><circle cx="17" cy="31" r="1.4"/></g>
      <g transform="translate(128 58)" fill="#b5352f"><path d="M-10 6h20l-3-3H-7z"/><rect x="-6" y="6" width="12" height="6" fill="#d9534f"/><path d="M-12 14h24l-4-3h-16z"/><rect x="-8" y="14" width="16" height="7" fill="#d9534f"/><path d="M0 -2l4 5H-4z"/></g>
      <path d="M0 82 Q40 70 80 80 T160 76 V100 H0Z" fill="#f0b860"/>
      <path d="M0 88 Q50 80 100 88 T160 86 V100 H0Z" fill="#e39a3a"/>`,
  },
};
