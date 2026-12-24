const $=s=>document.querySelector(s),stage=$('#stage'),game=$('#game');
const pick=a=>a[Math.floor(Math.random()*a.length)],shuffle=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const SOFT=game.classList.contains('theme-maths');
const P={
egg:`<svg viewBox="0 0 100 100"><ellipse cx="50" cy="56" rx="30" ry="38" fill="#fff4dc" stroke="#e8c98a" stroke-width="4"/><ellipse cx="40" cy="42" rx="7" ry="11" fill="#fff" opacity=".8"/></svg>`,
pen:`<svg viewBox="0 0 100 100"><g transform="rotate(-35 50 50)"><rect x="42" y="8" width="16" height="64" rx="6" fill="#4c8dff"/><rect x="42" y="8" width="16" height="14" rx="6" fill="#1d2b53"/><rect x="56" y="16" width="5" height="26" rx="2" fill="#1d2b53"/><path d="M42 72h16l-8 20z" fill="#f1d3b0"/><path d="M47 84h6l-3 8z" fill="#1d2b53"/></g></svg>`,
hen:`<svg viewBox="0 0 100 100"><path d="M40 20q4-12 10-6 4-10 10-2 8-4 6 8" fill="#ff4b4b"/><ellipse cx="50" cy="60" rx="32" ry="26" fill="#fff"/><circle cx="56" cy="34" r="16" fill="#fff"/><circle cx="60" cy="31" r="3.5" fill="#1d2b53"/><path d="M71 34l12 4-12 4z" fill="#ff9f2e"/><path d="M66 44q4 8-2 10" fill="#ff4b4b"/><path d="M20 52q-10-10-6-20 10 6 14 14z" fill="#eee"/><path d="M40 86v8M56 86v8" stroke="#ff9f2e" stroke-width="4" stroke-linecap="round"/><path d="M34 58q12 10 24 0" stroke="#e3e3e3" stroke-width="4" fill="none"/></svg>`,
net:`<svg viewBox="0 0 100 100"><defs><clipPath id="nc"><path d="M14 30q22 70 52 0z"/></clipPath></defs><path d="M62 30l30 58" stroke="#7a4a1e" stroke-width="7" stroke-linecap="round"/><path d="M14 30q22 70 52 0z" fill="#e8f6ff"/><g clip-path="url(#nc)" stroke="#4cc3ff" stroke-width="2.5"><path d="M10 38h60M10 48h60M10 58h60M10 68h60M18 26v60M26 26v60M34 26v60M42 26v60M50 26v60M58 26v60"/></g><ellipse cx="40" cy="30" rx="27" ry="9" fill="none" stroke="#1d2b53" stroke-width="5"/></svg>`,
jet:`<svg viewBox="0 0 100 100"><path d="M8 54q4-10 20-10h50q14 0 16 6-2 6-16 6H28q-16 0-20-2z" fill="#e8eef8" stroke="#1d2b53" stroke-width="3"/><path d="M44 46 30 16h10l22 30zM44 56 30 86h10l22-30z" fill="#4c8dff"/><path d="M14 46 8 30h8l10 16z" fill="#ff6b5b"/><circle cx="82" cy="50" r="3" fill="#1d2b53"/><circle cx="70" cy="50" r="3" fill="#1d2b53"/></svg>`,
ten:`<svg viewBox="0 0 100 100"><rect x="8" y="14" width="84" height="72" rx="16" fill="#ffd23f"/><text x="50" y="72" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="54" fill="#1d2b53">10</text></svg>`,
cat:`<svg viewBox="0 0 100 100"><path d="M20 34 26 8l18 18M80 34 74 8 56 26" fill="#ff9f2e"/><circle cx="50" cy="54" r="34" fill="#ff9f2e"/><path d="M22 40c8-4 14-2 18 4M78 40c-8-4-14-2-18 4" stroke="#e07a10" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="38" cy="52" r="5" fill="#1d2b53"/><circle cx="62" cy="52" r="5" fill="#1d2b53"/><path d="M46 62h8l-4 5z" fill="#ff6b8b"/><path d="M50 67q-6 7-12 3M50 67q6 7 12 3M12 60l22 2M12 70l22-4M88 60l-22 2M88 70l-22-4" stroke="#1d2b53" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`,
hat:`<svg viewBox="0 0 100 100"><ellipse cx="50" cy="76" rx="42" ry="10" fill="#1d2b53"/><path d="M28 76V26q22-8 44 0v50z" fill="#2f3f73"/><rect x="28" y="58" width="44" height="10" fill="#ff6b5b"/></svg>`,
bag:`<svg viewBox="0 0 100 100"><path d="M34 34q0-20 16-20t16 20" stroke="#7a4a1e" stroke-width="7" fill="none"/><path d="M18 34h64l-6 54H24z" fill="#c9844a"/><path d="M18 34h64l-2 14H20z" fill="#a8683a"/><circle cx="50" cy="62" r="7" fill="#ffd23f"/></svg>`,
fan:`<svg viewBox="0 0 100 100"><path d="M50 58v26M32 90h36" stroke="#1d2b53" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="40" r="32" fill="#e8f6ff" stroke="#1d2b53" stroke-width="4"/><g fill="#4cc3ff"><path d="M50 40C40 30 44 14 50 12c6 2 10 18 0 28z"/><path d="M50 40c14-4 24 8 22 14-4 4-20 2-22-14z"/><path d="M50 40c-4 14-20 18-24 12 0-6 10-16 24-12z"/></g><circle cx="50" cy="40" r="5" fill="#1d2b53"/></svg>`,
map:`<svg viewBox="0 0 100 100"><path d="M10 22l26-8 28 8 26-8v64l-26 8-28-8-26 8z" fill="#f4e3b1"/><path d="M36 14v64M64 22v64" stroke="#d9bf7f" stroke-width="3"/><path d="M20 66q14-6 20-20t28-10" stroke="#ff6b5b" stroke-width="4" stroke-dasharray="6 5" fill="none"/><path d="M68 30l10 10M78 30 68 40" stroke="#1d2b53" stroke-width="5" stroke-linecap="round"/></svg>`,
van:`<svg viewBox="0 0 100 100"><path d="M8 72V34q0-8 8-8h48l22 20v26z" fill="#4c8dff"/><path d="M64 30h-12v18h30z" fill="#bfe6ff"/><rect x="16" y="34" width="28" height="14" rx="3" fill="#bfe6ff"/><circle cx="28" cy="74" r="10" fill="#1d2b53"/><circle cx="70" cy="74" r="10" fill="#1d2b53"/><circle cx="28" cy="74" r="4" fill="#ddd"/><circle cx="70" cy="74" r="4" fill="#ddd"/></svg>`,
dog:`<svg viewBox="0 0 100 100"><circle cx="50" cy="52" r="32" fill="#c98b52"/><path d="M22 30q-14 10-8 40 10 0 14-12zM78 30q14 10 8 40-10 0-14-12z" fill="#7a4a1e"/><circle cx="39" cy="48" r="5" fill="#1d2b53"/><circle cx="61" cy="48" r="5" fill="#1d2b53"/><ellipse cx="50" cy="64" rx="13" ry="10" fill="#f1d3b0"/><ellipse cx="50" cy="60" rx="6" ry="4.5" fill="#1d2b53"/></svg>`,
sun:`<svg viewBox="0 0 100 100"><g stroke="#ffb21f" stroke-width="7" stroke-linecap="round"><path d="M50 6v12M50 82v12M6 50h12M82 50h12M19 19l8 8M73 73l8 8M81 19l-8 8M27 73l-8 8"/></g><circle cx="50" cy="50" r="24" fill="#ffd23f"/><circle cx="42" cy="47" r="3" fill="#1d2b53"/><circle cx="58" cy="47" r="3" fill="#1d2b53"/><path d="M41 56q9 8 18 0" stroke="#1d2b53" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
pig:`<svg viewBox="0 0 100 100"><path d="M24 30 20 12l18 10M76 30l4-18-18 10" fill="#ff9fb8"/><circle cx="50" cy="54" r="34" fill="#ffb3c6"/><ellipse cx="50" cy="62" rx="15" ry="11" fill="#ff8aa8"/><circle cx="44" cy="62" r="3.5" fill="#1d2b53"/><circle cx="56" cy="62" r="3.5" fill="#1d2b53"/><circle cx="38" cy="44" r="5" fill="#1d2b53"/><circle cx="62" cy="44" r="5" fill="#1d2b53"/></svg>`,
bed:`<svg viewBox="0 0 100 100"><path d="M10 30v52M90 56v26" stroke="#7a4a1e" stroke-width="8" stroke-linecap="round"/><rect x="10" y="54" width="80" height="16" rx="4" fill="#c9844a"/><rect x="14" y="44" width="76" height="14" rx="6" fill="#fff"/><rect x="16" y="36" width="20" height="12" rx="6" fill="#ffd23f"/><path d="M40 44h50v14H40z" fill="#4cc3ff"/></svg>`,
apple:`<svg viewBox="0 0 100 100"><path d="M50 30C30 18 12 32 16 58c4 26 22 36 34 30 12 6 30-4 34-30 4-26-14-40-34-28z" fill="#ff4b4b"/><path d="M50 30c0-8 2-14 6-18" stroke="#7a4a1e" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M56 18c8-8 20-6 22-2-8 6-16 6-22 2z" fill="#3ccf6e"/></svg>`
};
const PIP=SOFT?`<img class="pip" src="/images/learn/host/panda-idle.webp" alt="Panda, your guide" width="320" height="480" decoding="async">`:`<img class="pip" src="/images/buddy/panda-hi.webp" alt="Panda, your guide" width="104" height="120" decoding="async">`;
const PIPYAY=SOFT?PIP.replace('panda-idle','panda-cheer').replace('width="320"','width="436"'):PIP.replace('panda-hi','panda-yay');
const ENGINE=SOFT?`<img class="engine bus" src="/images/learn/obj/bus.webp" alt="" width="420" height="257">`:`<svg class="engine" viewBox="0 0 120 100"><rect x="10" y="30" width="70" height="50" rx="8" fill="#3ccf6e"/><rect x="60" y="8" width="44" height="72" rx="8" fill="#2fb45d"/><rect x="68" y="18" width="28" height="22" rx="4" fill="#bfe6ff"/><rect x="20" y="10" width="16" height="22" fill="#1d2b53"/><circle cx="30" cy="84" r="12" fill="#1d2b53"/><circle cx="78" cy="84" r="12" fill="#1d2b53"/><circle cx="30" cy="84" r="4" fill="#ffd23f"/><circle cx="78" cy="84" r="4" fill="#ffd23f"/></svg>`;
Object.assign(P,{
pin:`<svg viewBox="0 0 100 100"><circle cx="50" cy="30" r="20" fill="#ff4b4b"/><ellipse cx="44" cy="24" rx="6" ry="4" fill="#fff" opacity=".6"/><rect x="38" y="46" width="24" height="8" rx="3" fill="#c22"/><path d="M50 54v38" stroke="#9aa4b8" stroke-width="5" stroke-linecap="round"/></svg>`,
bin:`<svg viewBox="0 0 100 100"><rect x="22" y="22" width="56" height="10" rx="4" fill="#2fb45d"/><rect x="42" y="14" width="16" height="8" rx="3" fill="#2fb45d"/><path d="M26 34h48l-5 56H31z" fill="#3ccf6e"/><path d="M40 42v40M50 42v40M60 42v40" stroke="#2fb45d" stroke-width="4" stroke-linecap="round"/></svg>`,
wig:`<svg viewBox="0 0 100 100"><path d="M18 70q-6-50 32-56 38 6 32 56-6 14-14 18V48q-18 8-36 0v40q-8-4-14-18z" fill="#ffd23f"/><path d="M30 30q20-16 40 0" stroke="#e6b800" stroke-width="5" fill="none"/><path d="M22 60q2 14 8 22M78 60q-2 14-8 22" stroke="#e6b800" stroke-width="4" fill="none"/></svg>`,
lip:`<svg viewBox="0 0 100 100"><path d="M10 50q20-24 40-12 20-12 40 12-20 30-40 30T10 50z" fill="#ff4b6e"/><path d="M14 50q36 8 72 0" stroke="#b8243f" stroke-width="4" fill="none"/><ellipse cx="34" cy="40" rx="8" ry="3" fill="#fff" opacity=".5"/></svg>`,
pot:`<svg viewBox="0 0 100 100"><rect x="16" y="36" width="68" height="10" rx="5" fill="#4a5a80"/><rect x="44" y="28" width="12" height="8" rx="3" fill="#4a5a80"/><path d="M20 46h60v30q0 12-12 12H32q-12 0-12-12z" fill="#7a8ab0"/><path d="M8 52h12M80 52h12" stroke="#4a5a80" stroke-width="7" stroke-linecap="round"/></svg>`,
box:`<svg viewBox="0 0 100 100"><path d="M14 36l36-16 36 16-36 16z" fill="#e8b27a"/><path d="M14 36v40l36 16V52z" fill="#c9844a"/><path d="M86 36v40L50 92V52z" fill="#a8683a"/><path d="M32 28l36 16v14" stroke="#f4e3b1" stroke-width="5" fill="none"/></svg>`,
mop:`<svg viewBox="0 0 100 100"><path d="M62 8 44 64" stroke="#c9844a" stroke-width="6" stroke-linecap="round"/><path d="M30 62h28l4 8H26z" fill="#4c8dff"/><g stroke="#e8eef8" stroke-width="5" stroke-linecap="round"><path d="M30 72l-6 20M36 72l-3 21M42 72v21M48 72l3 21M54 72l6 20"/></g></svg>`,
log:`<svg viewBox="0 0 100 100"><rect x="14" y="40" width="66" height="30" rx="8" fill="#a8683a"/><path d="M24 48h40M30 60h36" stroke="#7a4a1e" stroke-width="3"/><ellipse cx="80" cy="55" rx="10" ry="15" fill="#e8b27a"/><ellipse cx="80" cy="55" rx="5" ry="8" fill="none" stroke="#c9844a" stroke-width="2"/><path d="M40 40q4-14 14-16" stroke="#3ccf6e" stroke-width="4" fill="none"/></svg>`,
top:`<svg viewBox="0 0 100 100"><path d="M50 8v14" stroke="#1d2b53" stroke-width="6" stroke-linecap="round"/><path d="M14 46q36-36 72 0L50 92z" fill="#ff6b5b"/><path d="M14 46q36 12 72 0" fill="#ffd23f"/><path d="M28 58q22 8 44 0" stroke="#fff" stroke-width="4" fill="none"/></svg>`,
igloo:`<svg viewBox="0 0 100 100"><path d="M8 80a42 42 0 0 1 84 0z" fill="#e8f6ff" stroke="#9fd3f0" stroke-width="3"/><path d="M14 62h72M22 46h56M50 40v22M32 62v18M68 62v18M38 46v16M62 46v16" stroke="#9fd3f0" stroke-width="3"/><path d="M38 80a12 12 0 0 1 24 0z" fill="#1d2b53"/></svg>`,
octopus:`<svg viewBox="0 0 100 100"><ellipse cx="50" cy="38" rx="28" ry="26" fill="#b06bff"/><g stroke="#b06bff" stroke-width="8" fill="none" stroke-linecap="round"><path d="M28 56q-12 14-4 28M40 60q-6 16 0 30M50 62v28M60 60q6 16 0 30M72 56q12 14 4 28"/></g><circle cx="40" cy="36" r="5" fill="#1d2b53"/><circle cx="60" cy="36" r="5" fill="#1d2b53"/><path d="M42 48q8 6 16 0" stroke="#1d2b53" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
star:`<svg viewBox="0 0 100 100"><path d="M50 8l12 28 30 3-23 20 7 30-26-16-26 16 7-30L8 39l30-3z" fill="#ffd23f" stroke="#e6b800" stroke-width="3"/></svg>`,
six:`<svg viewBox="0 0 100 100"><rect x="8" y="14" width="84" height="72" rx="16" fill="#4cc3ff"/><text x="50" y="72" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="58" fill="#1d2b53">6</text></svg>`
});

Object.assign(P,{
tree:`<svg viewBox="0 0 100 100"><rect x="44" y="58" width="12" height="34" rx="3" fill="#a8683a"/><circle cx="50" cy="38" r="26" fill="#3ccf6e"/><circle cx="32" cy="50" r="16" fill="#2fb45d"/><circle cx="68" cy="50" r="16" fill="#2fb45d"/><circle cx="42" cy="30" r="6" fill="#7fdc8f"/></svg>`,
flower:`<svg viewBox="0 0 100 100"><path d="M50 56v38" stroke="#2fb45d" stroke-width="5"/><path d="M50 78q-16-4-20-16 14 0 20 16zM50 84q16-4 20-16-14 0-20 16z" fill="#3ccf6e"/><g fill="#ff6b8b"><circle cx="50" cy="22" r="12"/><circle cx="66" cy="34" r="12"/><circle cx="60" cy="52" r="12"/><circle cx="40" cy="52" r="12"/><circle cx="34" cy="34" r="12"/></g><circle cx="50" cy="38" r="9" fill="#ffd23f"/></svg>`,
frog:`<svg viewBox="0 0 100 100"><ellipse cx="50" cy="64" rx="36" ry="26" fill="#3ccf6e"/><circle cx="32" cy="36" r="13" fill="#3ccf6e"/><circle cx="68" cy="36" r="13" fill="#3ccf6e"/><circle cx="32" cy="34" r="7" fill="#fff"/><circle cx="68" cy="34" r="7" fill="#fff"/><circle cx="33" cy="35" r="3.5" fill="#1d2b53"/><circle cx="67" cy="35" r="3.5" fill="#1d2b53"/><path d="M34 66q16 12 32 0" stroke="#1d2b53" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`,
rock:`<svg viewBox="0 0 100 100"><path d="M12 80q-4-24 16-40 14-14 32-10 22 4 28 26 6 20-8 24z" fill="#9aa4b8"/><path d="M28 46q10-8 22-6" stroke="#c7cedb" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M60 60l8 10" stroke="#7a849e" stroke-width="3"/></svg>`,
ball:`<svg viewBox="0 0 100 100"><circle cx="50" cy="52" r="38" fill="#ff6b5b"/><path d="M14 46q36 18 72 0" stroke="#fff" stroke-width="7" fill="none"/><path d="M50 14q-14 38 0 76" stroke="#ffd23f" stroke-width="7" fill="none"/></svg>`,
fish:`<svg viewBox="0 0 100 100"><path d="M14 50q22-28 56-12l18-14v52L70 62q-34 16-56-12z" fill="#ff9f2e"/><circle cx="30" cy="46" r="4" fill="#1d2b53"/><path d="M44 36q6 14 0 28" stroke="#e07a10" stroke-width="3" fill="none"/></svg>`,
eye:`<svg viewBox="0 0 100 100"><path d="M8 50q42-40 84 0-42 40-84 0z" fill="#fff" stroke="#1d2b53" stroke-width="4"/><circle cx="50" cy="50" r="17" fill="#4c8dff"/><circle cx="50" cy="50" r="8" fill="#1d2b53"/><circle cx="55" cy="45" r="4" fill="#fff"/></svg>`,
ear:`<svg viewBox="0 0 100 100"><path d="M34 34q2-26 28-26 26 2 26 30 0 18-14 28-10 8-10 20 0 12-12 12-14 0-16-14" fill="#f1c7a3" stroke="#d99b6c" stroke-width="4"/><path d="M50 36q2-12 14-12 12 2 10 16-2 10-12 14" stroke="#d99b6c" stroke-width="4" fill="none"/></svg>`,
nose:`<svg viewBox="0 0 100 100"><path d="M50 10q-6 40-26 58 0 18 26 18t26-18Q56 50 50 10z" fill="#f1c7a3" stroke="#d99b6c" stroke-width="4"/><ellipse cx="38" cy="74" rx="6" ry="4" fill="#b97a4e"/><ellipse cx="62" cy="74" rx="6" ry="4" fill="#b97a4e"/></svg>`,
mouth:`<svg viewBox="0 0 100 100"><path d="M12 40q38 40 76 0-6 40-38 40T12 40z" fill="#b8243f"/><path d="M34 64q16 14 32 0-6 12-16 12t-16-12z" fill="#ff8aa8"/><path d="M12 40q38 10 76 0" stroke="#ff4b6e" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`,
hand:`<svg viewBox="0 0 100 100"><path d="M30 92V52l-10-14q-4-8 4-10 6-2 10 6l6 8V16q0-8 7-8t7 8v24-30q0-8 7-8t7 8v30-24q0-8 7-8t7 8v46q0 34-30 34z" fill="#f1c7a3" stroke="#d99b6c" stroke-width="3"/></svg>`,
bell:`<svg viewBox="0 0 100 100"><path d="M50 12q-26 0-26 34v20l-10 12h72L76 66V46q0-34-26-34z" fill="#ffd23f" stroke="#e6b800" stroke-width="4"/><circle cx="50" cy="86" r="8" fill="#e6b800"/></svg>`,
circle:`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="#ff6b5b"/></svg>`,
square:`<svg viewBox="0 0 100 100"><rect x="14" y="14" width="72" height="72" rx="4" fill="#4c8dff"/></svg>`,
triangle:`<svg viewBox="0 0 100 100"><path d="M50 10 90 86H10z" fill="#3ccf6e"/></svg>`,
rectangle:`<svg viewBox="0 0 100 100"><rect x="6" y="28" width="88" height="46" rx="4" fill="#b06bff"/></svg>`
});
const BIGCAT=SOFT?`<img src="/images/learn/obj/kitten.webp" alt="Kitten" width="264" height="440">`:`<svg viewBox="0 0 120 130"><ellipse cx="60" cy="96" rx="40" ry="30" fill="#ff9f2e"/>${P.cat.replace('<svg viewBox="0 0 100 100">','<g transform="translate(10 0)">').replace('</svg>','</g>')}<path d="M100 100q22-10 12-34" stroke="#ff9f2e" stroke-width="10" fill="none" stroke-linecap="round"/></svg>`;
const NUMC=['#ff6b5b','#4c8dff','#3ccf6e','#b06bff','#ff9f2e'];
const fit=v=>{const t=String(v);return t.length>5?' xs':t.length>2?' sm':''};
const numCard=(n,c)=>SOFT?`<span class="ncard${fit(n)}" style="--c:${c||NUMC[n%5]}">${n}</span>`:`<svg viewBox="0 0 100 100"><rect x="8" y="14" width="84" height="72" rx="16" fill="${c||NUMC[n%5]}"/><text x="50" y="${String(n).length>4?64:70}" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="${String(n).length>4?30:String(n).length>2?40:54}" fill="#fff">${n}</text></svg>`;

/* ---------- soft 3D look for P1 Maths: real 3D objects, clay shapes, coins, clocks ---------- */
const OBJ=n=>`<img class="obj" src="/images/learn/obj/${n}.webp" alt="" draggable="false">`;
const grad=(id,a,b)=>`<defs><radialGradient id="${id}" cx="34%" cy="28%" r="80%"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient></defs>`;
const clay=(id,a,b,shape,hl)=>`<svg viewBox="0 0 100 100">${grad(id,a,b)}<ellipse cx="50" cy="93" rx="32" ry="5" fill="#2a1f5a" opacity=".16"/>${shape.replace('FILL',`url(#${id})`)}${hl||''}</svg>`;
if(SOFT){['apple','orange','strawberry','cookie','cupcake','shell','teddy','plate','bundle','stick','clip','tray'].forEach(n=>P[n]=OBJ(n));
  P.ball=OBJ('beachball');P.cat=OBJ('kitten');P.worm=OBJ('worm');P.bucket=OBJ('bucket_red');
  P.circle=clay('gci','#ffa08f','#e5432f','<circle cx="50" cy="48" r="38" fill="FILL"/>','<ellipse cx="37" cy="31" rx="12" ry="7" fill="#fff" opacity=".5"/>');
  P.square=clay('gsq','#8fb8ff','#3a6fe0','<rect x="14" y="12" width="72" height="72" rx="10" fill="FILL"/>','<rect x="22" y="20" width="26" height="9" rx="4.5" fill="#fff" opacity=".45"/>');
  P.triangle=clay('gtr','#8fe6a8','#26a85a','<path d="M50 10Q54 10 57 15L90 78Q92 86 84 86H16Q8 86 10 78L43 15Q46 10 50 10z" fill="FILL"/>','<ellipse cx="44" cy="34" rx="5" ry="9" fill="#fff" opacity=".45" transform="rotate(28 44 34)"/>');
  P.rectangle=clay('gre','#d3a6ff','#8a4be6','<rect x="6" y="26" width="88" height="50" rx="10" fill="FILL"/>','<rect x="14" y="33" width="30" height="8" rx="4" fill="#fff" opacity=".45"/>');
  P.star=clay('gst','#ffe58a','#f5a900','<path d="M50 9Q53 9 55 13L63 31 83 34Q89 35 85 40L70 54 74 74Q75 80 69 77L50 67 31 77Q25 80 26 74L30 54 15 40Q11 35 17 34L37 31 45 13Q47 9 50 9z" fill="FILL"/>','<ellipse cx="42" cy="30" rx="5" ry="8" fill="#fff" opacity=".5" transform="rotate(25 42 30)"/>');
}
/* Singapore money, drawn simply: coins are gold discs, notes are coloured cards (not copies of the real designs) */
const MONEY={5:['5¢','#f6d77a','#c89a2a'],10:['10¢','#f6d77a','#c89a2a'],20:['20¢','#f6d77a','#c89a2a'],50:['50¢','#f6d77a','#c89a2a'],100:['$1','#ffe08a','#b8861a'],200:['$2','#c9a8ff','#7c4fd6'],500:['$5','#9fe3b4','#2f9e5a'],1000:['$10','#ffa3a3','#d34848']};
const money=c=>c<100?c+'¢':'$'+(c%100?(c/100).toFixed(2):c/100);
const coin=v=>{const [t,a,b]=MONEY[v];if(v>=200)return `<svg viewBox="0 0 120 70" class="note">${grad('gn'+v,a,b)}<rect x="4" y="6" width="112" height="60" rx="9" fill="url(#gn${v})"/><rect x="10" y="12" width="100" height="48" rx="6" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2"/><circle cx="88" cy="36" r="13" fill="#fff" opacity=".35"/><text x="38" y="47" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="30" fill="#fff">${t}</text></svg>`;
  const r=v>=100?44:v>=50?42:v>=20?38:v>=10?34:30;return `<svg viewBox="0 0 100 100" class="coin">${grad('gc'+v,a,b)}<ellipse cx="50" cy="93" rx="${r*.8}" ry="5" fill="#2a1f5a" opacity=".18"/><circle cx="50" cy="${50-2}" r="${r}" fill="url(#gc${v})" stroke="${b}" stroke-width="3"/><circle cx="50" cy="48" r="${r-7}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><text x="50" y="${48+r*.33}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="${r*.82}" fill="#7a5410">${t}</text></svg>`};
const coins=list=>`<div class="coins">${list.map(v=>`<span>${coin(v)}</span>`).join('')}</div>`;
/* a clay clock face: h hours, m minutes (0 or 30) */
const clock=(h,m=0)=>{const ha=((h%12)+m/60)*30,ma=m*6;return `<svg viewBox="0 0 100 100" class="clock">${grad('gk','#ffffff','#e7e9f6')}<ellipse cx="50" cy="94" rx="30" ry="4" fill="#2a1f5a" opacity=".16"/><circle cx="50" cy="48" r="44" fill="#7c5cff"/><circle cx="50" cy="48" r="38" fill="url(#gk)"/>${range(1,12).map(i=>{const a=i*Math.PI/6;return `<text x="${(50+29*Math.sin(a)).toFixed(1)}" y="${(48-29*Math.cos(a)+3.8).toFixed(1)}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="10.5" fill="#1d2b53">${i}</text>`}).join('')}<line x1="50" y1="48" x2="50" y2="31" stroke="#1d2b53" stroke-width="5" stroke-linecap="round" transform="rotate(${ha} 50 48)"/><line x1="50" y1="48" x2="50" y2="18" stroke="#ff6a3d" stroke-width="3.2" stroke-linecap="round" transform="rotate(${ma} 50 48)"/><circle cx="50" cy="48" r="4" fill="#1d2b53"/></svg>`};
const tname=(h,m=0)=>m?`half past ${h}`:`${h} o'clock`;
/* a stick n paper clips long, with the clips under it (for measuring) */
const stickLen=(n,clips,u)=>`<div class="len" style="--n:${n}${u?';--u:'+u:''}"><span class="lstick"></span>${clips?`<span class="lclips">${range(1,n).map(()=>OBJ('clip')).join('')}</span>`:''}</div>`;
const ORD=['','1st','2nd','3rd','4th','5th','6th','7th','8th','9th','10th'],ORDW=['','first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth'];
const CAST=['duckling','piglet','koala','fox','puppy','kitten','hedgehog','elephant','lion','polarbear'];
const friend=n=>`<img class="fri" src="/images/learn/stage/f-${n}.webp" alt="${n}" draggable="false">`;
const lineup=(k,mark)=>`<div class="lineup">${CAST.slice(0,k).map((n,i)=>`<span class="${i+1===mark?'mark':''}">${friend(n)}</span>`).join('')}</div>`;
const tensOnes=(t,o)=>`<div class="tens">${range(1,t).map(()=>`<span class="tb">${OBJ('bundle')}</span>`).join('')}${range(1,o).map(()=>`<span class="to">${OBJ('stick')}</span>`).join('')}</div>`;

const icons=(n,ic)=>`<div class="icons">${range(1,n).map(i=>`<span style="animation-delay:${i*.05}s">${P[ic]}</span>`).join('')}</div>`;

const track=(name,p)=>{try{window.gtag&&window.gtag('event',name,Object.assign({chapter:C.id},p||{}))}catch(e){}};

function phon(o){const V=o.vowel;
 const letters=[...new Set([...o.blends,...o.bridge,...o.train.map(x=>x[0])].join('').split(''))];
 const words=[...new Set([...o.blends,...o.recap,...o.bridge,...o.family.flatMap(([f,e])=>f.map(c=>c+e))])];
 return {id:o.id,vowel:V,title:o.title,next:o.next,
  clips:['hello','meet','taphint','family','recap','g_balloon','g_train','g_feed','g_bridge','p_yay','p_woohoo','p_gotit','p_high5','p_amazing','t_oops','t_almost','yum','bleh','level','hooray',...letters.map(c=>'s_'+c),...words.map(w=>'w_'+w)],
  slides:[{t:'hello',v:'hello',text:`Hi there! Today we learn the short <b>${V}</b> sound, like in <b>${o.keyword}</b>.`},
   {t:'meet',v:'meet',letter:V,pic:o.key,text:`<b>${V}</b> says “${V}” as in <b>${V}</b>${o.keyword.slice(1)}. ${o.mouth}`},
   ...o.blends.map(w=>({t:'blend',w,v:'taphint'})),
   {t:'family',v:'family',rows:o.family},
   {t:'recap',v:'recap',text:`Super! You know the short <b>${V}</b> sound!`,items:o.recap}],
  levels:[
   {id:'balloon',type:'balloon',name:'Balloon Pop',icon:o.key,title:'Balloon Pop',hint:'Pop the word for this picture!',rounds:()=>shuffle(o.balloon).map(([a,...d])=>({show:P[a],ans:a,opts:[a,...d]}))},
   {id:'train',type:'train',name:'Word Train',icon:o.train[0][0],title:'Word Train',hint:'Which letter fixes the train?',rounds:()=>shuffle(o.train).map(([w,x,y])=>({pic:P[w],cars:[w[0],null,w[2]],ans:V,opts:[V,x,y]}))},
   {id:'cat',type:'feed',name:'Feed the Cat',icon:'cat',title:'Feed the Cat',hint:`This cat only eats <b style="color:#ff6b5b">${V}</b> words! Tap them.`,good:o.good,bad:o.bad,render:w=>P[w]+`<span>${hlv(w)}</span>`},
   {id:'bridge',type:'bridge',name:'Bridge Builder',icon:o.bridge[1],title:'Bridge Builder',hint:'Spell the picture to build the bridge!',say:ch=>'s_'+ch,rounds:()=>shuffle(o.bridge).slice(0,4).map(w=>({sign:P[w],seq:[...w]}))}]};
}
const C=(()=>{/*CONFIG*/})();
const hlv=w=>[...String(w)].map(ch=>ch===C.vowel?`<b>${ch}</b>`:ch).join('');

/* ---------- sound ---------- */
let ac=null,musicOn=true,mTimer=null,run=0;
function ctx(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}return ac}
function tone(notes,type='triangle',vol=.18){const a=ctx();if(!a)return;notes.forEach(([f,d,f2],i)=>{const o=a.createOscillator(),g=a.createGain();o.type=type;const t=a.currentTime+i*.1;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.02)})}
function noise(d,vol=.2,delay=0){const a=ctx();if(!a)return;const b=a.createBuffer(1,a.sampleRate*d,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1;const s=a.createBufferSource(),g=a.createGain(),t=a.currentTime+delay;s.buffer=b;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(g).connect(a.destination);s.start(t)}
const sfx={pop:()=>{noise(.08,.35);tone([[900,.12,300]],'square',.08)},yay:()=>tone([[523,.14],[659,.14],[784,.14],[1047,.35]]),boing:()=>tone([[180,.35,520]],'sine',.25),click:()=>tone([[700,.06]],'square',.06),
 choo:()=>{noise(.22,.25,0);noise(.22,.25,.3);noise(.3,.25,.6);tone([[740,.5],[620,.5]],'sine',.12)},munch:()=>{tone([[200,.07]],'square',.12);setTimeout(()=>tone([[170,.07]],'square',.12),120);setTimeout(()=>tone([[200,.07]],'square',.12),240)},
 bleh:()=>tone([[300,.4,120]],'sawtooth',.08),win:()=>tone([[523,.18],[523,.12],[523,.12],[698,.5],[880,.2],[784,.2],[1047,.6]]),ding:i=>tone([[392*Math.pow(1.122,i),.18]])};
const raw={},dec={};let curSrc=null,voiceUntil=0;
const VB=C.voiceBase,HAS=window.TT_HAS?new Set(window.TT_HAS):null,COMMONV=/^(n_|o_|p_|t_|yum$|bleh$|level$|hooray$)/;
const vurl=k=>VB?VB+(COMMONV.test(k)?'common/':C.id+'/')+k+'.mp3':'audio/'+k+'.mp3';
const vhas=k=>!HAS||HAS.has(COMMONV.test(k)?'common/'+k:C.id+'/'+k);
const loadV=k=>{if(!raw[k]&&vhas(k))raw[k]=fetch(vurl(k)).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null)};
(C.clips||[]).forEach(loadV);
function getBuf(k){loadV(k);if(!raw[k])return Promise.resolve(null);if(!dec[k])dec[k]=raw[k].then(b=>b&&ctx()?ctx().decodeAudioData(b.slice(0)):null).catch(()=>null);return dec[k]}
const warm=()=>Object.keys(raw).forEach(getBuf);
async function voice(k){if(!k)return;const r=run;const b=await getBuf(k);const a=ctx();if(!b||!a||r!==run)return;try{curSrc&&curSrc.stop()}catch(e){}
  const s=a.createBufferSource();s.buffer=b;s.connect(a.destination);s.start();curSrc=s;voiceUntil=a.currentTime+b.duration}
/* Panda and Bunny pop up to cheer (or say "oh no") during the games */
let budT=0;function bud(kind){let b=document.getElementById('ttBud');if(!b){b=document.createElement('img');b.id='ttBud';b.alt='';b.setAttribute('aria-hidden','true');document.body.appendChild(b);const st=document.createElement('style');st.textContent='#ttBud{position:fixed;right:12px;bottom:72px;height:132px;width:auto;z-index:60;pointer-events:none;transform:translateY(160%);transition:transform .35s cubic-bezier(.34,1.56,.64,1);filter:drop-shadow(0 8px 10px rgba(0,0,0,.25))}#ttBud.on{transform:none}@media(max-width:640px){#ttBud{height:96px}}';document.head.appendChild(st);['panda-yay','bunny-yay','bunny-oh'].forEach(n=>{const i=new Image();i.src='/images/buddy/'+n+'.webp'})}
  b.src=SOFT&&kind!=='bunny-oh'?'/images/learn/host/'+(kind==='panda-yay'?'panda-cheer':'bunny-jump')+'.webp':'/images/buddy/'+kind+'.webp';b.classList.add('on');clearTimeout(budT);budT=setTimeout(()=>b.classList.remove('on'),1900)}
const cheer=()=>{voice(pick(['p_yay','p_woohoo','p_gotit','p_high5','p_amazing']));bud(pick(['panda-yay','bunny-yay']))},tryAgain=()=>{voice(pick(['t_oops','t_almost']));bud('bunny-oh')};
const TUNE=[523,0,659,0,784,659,587,0,698,0,880,698,523,659,784,0,1047,0,784,659,587,0,523,0];
function music(){clearInterval(mTimer);if(!musicOn)return;let i=0;mTimer=setInterval(()=>{const f=TUNE[i++%TUNE.length];const q=ac&&ac.currentTime<voiceUntil?.3:1;if(f)tone([[f/2,.22]],'sine',.04*q);if(i%4===1)tone([[f?f/4:131,.15]],'triangle',.035*q)},220)}
$('#music').addEventListener('click',()=>{musicOn=!musicOn;$('#music').style.opacity=musicOn?1:.45;ctx();music()});
const startAudio=()=>{ctx();if(musicOn&&!mTimer)music();warm()};

/* ---------- fx ---------- */
function confetti(n=34){const c=['#ff6b5b','#ffd23f','#3ccf6e','#fff','#4cc3ff'];for(let i=0;i<n;i++){const d=document.createElement('i');d.className='conf';d.style.left=Math.random()*100+'%';d.style.background=c[i%5];d.style.animationDelay=Math.random()*.4+'s';game.appendChild(d);setTimeout(()=>d.remove(),2200)}}
function plus(el,txt='+1 ★'){const g=game.getBoundingClientRect(),r=el.getBoundingClientRect(),p=document.createElement('span');p.className='plus';p.textContent=txt;p.style.left=(r.left-g.left+r.width/2-30)+'px';p.style.top=(r.top-g.top)+'px';game.appendChild(p);setTimeout(()=>p.remove(),950)}
function shake(el){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')}

/* ---------- state ---------- */
const LEVELS=C.levels;
let best={};try{best=JSON.parse(localStorage.getItem(C.id)||'{}')||{}}catch(e){}
const save=()=>{try{localStorage.setItem(C.id,JSON.stringify(best))}catch(e){}};
let miss=0,cur=0;
const total=()=>LEVELS.reduce((a,l)=>a+(best[l.id]||0),0);
const hud=(name,prog)=>`<div class="hud"><span>${name}</span><span id="prog">${prog}</span></div>`;
function drawTotal(){$('#total').textContent='★ '+total()+' / 12'}
const prog=(n,of)=>{const p=$('#prog');if(p)p.textContent=`${n} / ${of}`};

function gameMap(){run++;drawTotal();
  const open=i=>i===0||best[LEVELS[i-1].id]>0;
  const nextI=LEVELS.findIndex((l,i)=>open(i)&&!best[l.id]);
  stage.innerHTML=`<div class="center"><p class="big">Game Island</p>
   <div class="levels">${LEVELS.map((l,i)=>`<button class="lv ${open(i)?'':'locked'} ${i===nextI?'next':''}" data-i="${i}" style="animation-delay:${i*.08}s" ${open(i)?'':'aria-disabled="true"'}>${P[l.icon]||numCard(l.icon)}${l.name}<span class="st">${'★'.repeat(best[l.id]||0)}${'☆'.repeat(3-(best[l.id]||0))}</span></button>`).join('')}</div></div>`;
  stage.querySelectorAll('.lv').forEach(b=>b.addEventListener('click',()=>{const i=+b.dataset.i;if(!open(i)){sfx.boing();shake(b);return}sfx.click();startAudio();play(i)}));
}
function play(i){cur=i;miss=0;const r=++run;const l=LEVELS[i];track('tutu_game_start',{level:l.id});({balloon,train,feed,bridge})[l.type](r,l);voice('g_'+l.type)}
async function done(r){if(r!==run)return;const l=LEVELS[cur],s=miss<=1?3:miss<=3?2:1;best[l.id]=Math.max(best[l.id]||0,s);save();drawTotal();sfx.win();confetti(60);
  const last=cur===LEVELS.length-1;track('tutu_level_complete',{level:l.id,stars:s});if(last)track('tutu_chapter_complete',{stars:total()});
  setTimeout(()=>voice(last?'hooray':'level'),700);
  stage.innerHTML=`<div class="center">${PIPYAY.replace('class="pip"','class="pip dance"')}<p class="big">${last?'You beat the island!':'Level complete!'}</p>
   <div style="font-size:clamp(44px,8vw,72px);color:#ffd23f;text-shadow:0 4px 0 #1d2b53;letter-spacing:6px">${'★'.repeat(s)}<span style="opacity:.35">${'★'.repeat(3-s)}</span></div>
   <button class="btn" id="nx">${last?'Back to home':'Next level ▶'}</button>${last&&C.next?`<a class="btn" style="text-decoration:none;background:#3ccf6e;box-shadow:0 7px 0 #22994d" href="${C.next.href}" target="_top">${C.next.label} ▶</a>`:''}</div>`;
  $('#nx').addEventListener('click',()=>{sfx.click();last?home():play(cur+1)});
}

/* 1. Balloon pop: pop the balloon that matches the card */
function balloon(r,l){
  const rounds=l.rounds();let k=0;const n=rounds.length;
  function round(){if(r!==run)return;if(k===n)return done(r);
    const q=rounds[k];window.__a=q.ans;
    stage.innerHTML=hud(l.title,`${k} / ${n}`)+`<div class="center" style="justify-content:flex-start;padding-top:52px;pointer-events:none"><div class="card ${q.wide?'wide':''}">${q.show}</div><p class="hint">${l.hint}</p></div>`;
    let solved=false;const opts=shuffle(q.opts.slice());
    function launch(w,i){if(solved||r!==run)return;const b=document.createElement('button');b.className='balloon';b.setAttribute('aria-label',w);
      b.style.left=(8+i*30+Math.random()*6)+'%';b.style.setProperty('--t',(7+Math.random()*2.5)+'s');
      b.innerHTML=`<div class="b${fit(w)}" style="--bc:${NUMC[(i+k)%5]};background:${NUMC[(i+k)%5]}">${w}</div><i></i>`;stage.appendChild(b);
      b.addEventListener('animationend',e=>{if(e.animationName==='rise'){b.remove();launch(w,i)}});
      b.addEventListener('click',()=>{if(solved)return;if(String(w)===String(q.ans)){solved=true;sfx.pop();cheer();plus(b);b.classList.add('popped');confetti(20);k++;setTimeout(round,1100)}
        else{miss++;sfx.boing();tryAgain();b.classList.remove('nope');void b.offsetWidth;b.classList.add('nope')}});}
    opts.forEach((w,i)=>setTimeout(()=>launch(w,i),i*500));
  }
  round();
}
/* 2. Train: tap the carriage that fills the gap */
function train(r,l){
  const rounds=l.rounds();let k=0;const n=rounds.length;
  function round(){if(r!==run)return;if(k===n)return done(r);
    const q=rounds[k];window.__a=q.ans;
    stage.innerHTML=hud(l.title,`${k} / ${n}`)+(q.pic?`<div class="card" style="position:absolute;right:4%;top:52px;width:clamp(80px,13vw,120px)">${q.pic}</div>`:'')+`
     <div class="track"></div><div class="train ${q.cars.length>3?'long':''}" id="tr">${ENGINE}${q.cars.map(c=>c===null?'<div class="car gap" id="gap">?</div>':`<div class="car${fit(c)}">${l.show&&!String(c).startsWith('<')&&l.showCars?l.show(c):c}</div>`).join('')}</div>
     <p class="hint" style="position:absolute;left:50%;transform:translateX(-50%);top:calc(46% + 26px);white-space:nowrap">${l.hint}</p>
     <div class="yard">${shuffle(q.opts.slice()).map(o=>`<button class="car${l.show?'':fit(o)}" data-l="${o}" aria-label="${o}">${l.show?l.show(o):o}</button>`).join('')}</div>`;
    let solved=false;
    stage.querySelectorAll('.yard .car').forEach(b=>b.addEventListener('click',async()=>{if(solved)return;
      if(b.dataset.l===String(q.ans)){solved=true;sfx.click();const g=$('#gap');g.innerHTML=l.show?l.show(q.ans):q.ans;if(!l.show)g.className+=fit(q.ans);g.classList.add('filled');b.style.visibility='hidden';plus(g);cheer();
        await wait(700);if(r!==run)return;sfx.choo();$('#tr').classList.add('go');k++;await wait(1700);round()}
      else{miss++;sfx.boing();tryAgain();shake(b)}}));
  }
  round();
}
/* 3. Feed the cat: tap only the items that follow the rule */
function feed(r,l){
  const good=l.good,bad=l.bad;window.__good=good.map(String);let eaten=0;const need=5;
  stage.innerHTML=hud(l.title,`0 / ${need}`)+`<div class="center" style="justify-content:flex-start;padding-top:52px;pointer-events:none"><p class="hint">${l.hint}</p></div>
    <div class="belt"></div><div class="bigcat" id="cat">${BIGCAT}</div>`;
  const catEl=$('#cat');let q=[];
  function nextItem(){if(!q.length)q=shuffle([...good,...good.slice(0,3),...bad,...bad]);return q.pop()}
  function spawn(){if(r!==run||eaten>=need)return;const w=nextItem(),b=document.createElement('button');b.className='item';b.setAttribute('aria-label',String(w));
    b.style.setProperty('--t','6.5s');b.innerHTML=l.render(w);stage.appendChild(b);
    b.addEventListener('animationend',()=>b.remove());
    b.addEventListener('click',()=>{if(b.dataset.done)return;b.dataset.done=1;
      if(good.includes(w)){const c=catEl.getBoundingClientRect(),s=b.getBoundingClientRect();b.style.left=s.left-stage.getBoundingClientRect().left+'px';b.style.animation='none';
        requestAnimationFrame(()=>{b.classList.add('eaten');b.style.transform=`translate(${c.left-s.left+c.width*.3}px,${c.top-s.top+c.height*.3}px) scale(.2)`});
        setTimeout(()=>{b.remove();sfx.munch();voice('yum');catEl.classList.remove('munch');void catEl.offsetWidth;catEl.classList.add('munch');plus(catEl,'yum!');eaten++;prog(eaten,need);if(eaten>=need)setTimeout(()=>done(r),900)},450)}
      else{miss++;sfx.bleh();voice('bleh');b.classList.add('bad');catEl.classList.remove('bleh');void catEl.offsetWidth;catEl.classList.add('bleh');setTimeout(()=>{b.style.animationPlayState='running'},600)}});
    setTimeout(spawn,1700);
  }
  spawn();
}
/* 4. Bridge: tap the planks in the right order */
function bridge(r,l){
  const rounds=l.rounds();let k=0;const n=rounds.length;
  function round(){if(r!==run)return;if(k===n)return done(r);
    const q=rounds[k];window.__seq=q.seq.map(String);let got=0;const m=q.seq.length;
    stage.innerHTML=hud(l.title,`${k} / ${n}`)+`<div class="bank l"></div><div class="river"></div><div class="bank r"></div>
      <div class="walker" id="pip">${PIP}</div>${q.sign?`<div class="sign card" style="animation:none">${q.sign}</div>`:''}
      <div class="slots">${q.seq.map(()=>'<span></span>').join('')}</div>
      <p class="hint" style="position:absolute;left:50%;transform:translateX(-50%);top:52px;white-space:nowrap">${l.hint}</p>
      <div class="planks">${shuffle(q.seq.map((v,i)=>[v,i])).map(([v])=>`<button class="plank${l.show?'':fit(v)}" data-l="${v}" aria-label="${v}">${l.show?l.show(v):v}</button>`).join('')}</div>`;
    stage.querySelectorAll('.plank').forEach(b=>b.addEventListener('click',async()=>{if(got>=m)return;
      if(b.dataset.l===String(q.seq[got])){const s=stage.querySelectorAll('.slots span')[got];s.innerHTML=l.show?l.show(q.seq[got]):q.seq[got];if(!l.show)s.className=fit(q.seq[got]).trim();s.classList.add('on');b.classList.add('used');if(l.say)voice(l.say(q.seq[got]));else sfx.ding(got);got++;
        if(got===m){setTimeout(cheer,500);plus(s);const p=$('#pip');p.style.left='80%';await wait(2300);if(r!==run)return;k++;round()}}
      else{miss++;sfx.boing();tryAgain();shake(b)}}));
  }
  round();
}

/* ---------- home ---------- */
$('#home').addEventListener('click',()=>{sfx.click();home()});
let lessonDone=false;try{lessonDone=localStorage.getItem(C.id+'-lesson')==='1'}catch(e){}
function home(){run++;drawTotal();
  const gDone=LEVELS.every(l=>best[l.id]);
  stage.innerHTML=`<div class="center"><div style="display:flex;align-items:center;gap:12px">${PIP}<p class="big">${C.title}</p></div>
   <div class="segs"><button class="seg ${lessonDone?'done':'go'}" id="segL"><span class="ico"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg></span>1. Lesson<small>${lessonDone?'Done! ✔':'Start here'}</small></button>
   <button class="seg ${lessonDone?(gDone?'done':'go'):'locked'}" id="segG" style="animation-delay:.1s"><span class="ico">${lessonDone?'<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>':'<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>'}</span>2. Game<small>${lessonDone?total()+' / 12 stars':'Finish the lesson first'}</small></button></div></div>`;
  $('#segL').addEventListener('click',()=>{sfx.click();startAudio();track('tutu_lesson_start');lesson(0)});
  $('#segG').addEventListener('click',e=>{if(!lessonDone){sfx.boing();shake(e.currentTarget);return}sfx.click();startAudio();gameMap()});
}

/* ---------- lesson ---------- */
const SL=C.slides;
function lesson(i){const r=++run;const sl=SL[i];
  const nav=`<button class="btn nextbtn" id="nxt" hidden>${i===SL.length-1?'Play the game ▶':'Next ▶'}</button>${i?'<button class="backbtn" id="bk" aria-label="Back">◀</button>':''}`;
  const top=`<div class="hud"><span>Lesson</span><span class="dots">${SL.map((_,k)=>`<i class="${k<=i?'on':''}"></i>`).join('')}</span></div>`;
  const ready=()=>{const n=$('#nxt');if(n&&n.hidden){n.hidden=false;sfx.yay()}};
  let html='',wire=()=>{};
  const t=sl.t;
  if(t==='hello'){html=`<div class="center">${PIP}<div class="bubble">${sl.text}</div></div>`;wire=()=>setTimeout(ready,600)}
  if(t==='meet'){html=`<div class="center"><div style="display:flex;align-items:center;gap:clamp(16px,5vw,50px)"><div class="bigA">${sl.letter}</div><button class="tapme" id="ap" aria-label="${sl.pic}">${P[sl.pic]}</button></div><div class="bubble">${sl.text}</div></div>`;
    wire=()=>$('#ap').addEventListener('click',e=>{const b=e.currentTarget;b.classList.remove('spin');void b.offsetWidth;b.classList.add('spin');voice('s_'+sl.letter);ready()})}
  if(t==='blend'){const w=sl.w;
    html=`<div class="center"><div class="bubble">Tap each letter and say its sound. Then watch!</div>
      <div class="ltiles" id="lt">${[...w].map((ch,k)=>`<button class="lt ${ch===C.vowel?'vowel':''}" style="animation-delay:${k*.2}s">${ch}</button>`).join('')}</div>
      <div class="card" id="pic" style="visibility:hidden">${P[w]}</div></div>`;
    wire=()=>{let n=0;stage.querySelectorAll('.lt').forEach(b=>b.addEventListener('click',()=>{if(b.classList.contains('on'))return;b.classList.add('on');voice('s_'+b.textContent);n++;
      if(n===w.length)setTimeout(()=>{if(r!==run)return;$('#lt').classList.add('joined');sfx.pop();voice('w_'+w);setTimeout(()=>{if(r!==run)return;const p=$('#pic');p.style.visibility='visible';p.style.animation='none';void p.offsetWidth;p.style.animation='';stage.querySelector('.bubble').innerHTML=`${[...w].map(ch=>ch===C.vowel?`<b>${ch}</b>`:ch).join(' + ')} = <b>${w}</b>!`;confetti(18);ready()},650)},350)}))}}
  if(t==='family'){html=`<div class="center"><div class="bubble">Change the first letter to make new words! Tap the yellow letter.</div>
     ${sl.rows.map(([o,e])=>`<div class="fam" data-o="${o.join(',')}" data-e="${e}"><button class="lt flip">${o[0]}</button>${[...e].map(ch=>`<span class="lt ${ch===C.vowel?'vowel':''}">${ch}</span>`).join('')}<div class="card">${P[o[0]+e]}</div></div>`).join('')}</div>`;
    wire=()=>{const seen=new Set();stage.querySelectorAll('.fam').forEach((f,k)=>{const o=f.dataset.o.split(','),b=f.querySelector('.flip');let j=0;
      b.addEventListener('click',()=>{j=(j+1)%o.length;b.classList.remove('turn');void b.offsetWidth;b.classList.add('turn');setTimeout(()=>{b.textContent=o[j];f.querySelector('.card').innerHTML=P[o[j]+f.dataset.e]},200);voice('w_'+o[j]+f.dataset.e);seen.add(k);if(seen.size===sl.rows.length)setTimeout(ready,500)})})}}
  if(t==='recap'){html=`<div class="center"><div class="bubble">${sl.text}</div>
     <div class="recap">${sl.items.map((w,k)=>`<div style="animation-delay:${k*.12}s">${P[w]||''}${sl.label?sl.label(w):hlv(w)}</div>`).join('')}</div></div>`;
    wire=()=>{confetti(40);setTimeout(ready,500)}}
  /* maths slides */
  if(t==='count'){const st=sl.step||1;html=`<div class="center"><div class="bubble">${sl.text}</div>${sl.pic?`<div class="cpic">${sl.pic}</div>`:''}<div class="tapcount${sl.row?' row':''}" id="tc">${range(1,sl.n).map(i=>`<button class="tc" aria-label="item ${i}">${P[sl.icon]}<b></b></button>`).join('')}</div><div class="bignum" id="bn">&nbsp;</div></div>`;
    wire=()=>{let n=0;stage.querySelectorAll('.tc').forEach(b=>b.addEventListener('click',()=>{if(b.classList.contains('on'))return;n++;b.classList.add('on');b.querySelector('b').textContent=n*st;sfx.ding(n);voice('n_'+n*st);$('#bn').textContent=n*st;
      if(n===sl.n){setTimeout(()=>{if(r!==run)return;stage.querySelector('.bubble').innerHTML=sl.done;confetti(18);ready()},500)}}))}}
  if(t==='line'){html=`<div class="center"><div class="bubble">${sl.text}</div><div class="nline" id="nl">${range(sl.from,sl.to).map(i=>`<button class="nb" data-n="${i}">${i}</button>`).join('')}<div class="hopper" id="hp">${PIP}</div></div></div>`;
    wire=()=>{let want=sl.from;stage.querySelectorAll('.nb').forEach(b=>b.addEventListener('click',()=>{const v=+b.dataset.n;if(v!==want){sfx.boing();shake(b);return}b.classList.add('on');sfx.ding(v-sl.from);voice('n_'+v);
      const hp=$('#hp'),nl=$('#nl').getBoundingClientRect(),br=b.getBoundingClientRect();hp.style.left=(br.left-nl.left+br.width/2)+'px';want++;if(want>sl.to)setTimeout(()=>{if(r!==run)return;stage.querySelector('.bubble').innerHTML=sl.done;confetti(18);ready()},400)}))}}
  if(t==='join'){const a=sl.a,b2=sl.b;html=`<div class="center"><div class="bubble">${sl.text}</div>
      <div class="joinbox" id="jb"><div class="grp" id="ga">${icons(a,sl.icon)}<b>${a}</b></div><div class="plus-s">+</div><div class="grp" id="gb">${icons(b2,sl.icon)}<b>${b2}</b></div></div>
      <button class="btn" id="jg">Put them together!</button><div class="eqn" id="eq">&nbsp;</div></div>`;
    wire=()=>$('#jg').addEventListener('click',e=>{e.currentTarget.hidden=true;$('#jb').classList.add('joined');sfx.pop();setTimeout(()=>{if(r!==run)return;$('#eq').innerHTML=`${a} + ${b2} = <b>${a+b2}</b>`;voice('n_'+(a+b2));confetti(18);ready()},700)})}
  if(t==='hop'){const s0=sl.start,add=Math.abs(sl.add),dir=sl.add<0?-1:1;html=`<div class="center"><div class="bubble">${sl.text}</div><div class="nline" id="nl">${range(0,10).map(i=>`<span class="nb ${i===s0?'on':''}" data-n="${i}">${i}</span>`).join('')}<div class="hopper" id="hp">${PIP}</div></div>
      <button class="btn" id="hb">Hop! (${add} to go)</button><div class="eqn" id="eq">&nbsp;</div></div>`;
    wire=()=>{let at=s0,left=add;const place=()=>{const b=stage.querySelector(`.nb[data-n="${at}"]`),nl=$('#nl').getBoundingClientRect(),br=b.getBoundingClientRect();$('#hp').style.left=(br.left-nl.left+br.width/2)+'px'};requestAnimationFrame(place);
      $('#hb').addEventListener('click',e=>{if(!left)return;at+=dir;left--;sfx.ding(add-left);voice('n_'+at);stage.querySelector(`.nb[data-n="${at}"]`).classList.add('on');place();e.currentTarget.textContent=left?`Hop! (${left} to go)`:'Done!';
        if(!left){e.currentTarget.disabled=true;setTimeout(()=>{if(r!==run)return;$('#eq').innerHTML=dir>0?`${s0} + ${add} = <b>${s0+add}</b>`:`${s0} − ${add} = <b>${s0-add}</b>`;confetti(18);ready()},500)}})}}
  if(t==='reveal'){html=`<div class="center"><div class="bubble">${sl.text}</div><div class="reveal">${sl.items.map((it,k)=>`<button class="rv" style="animation-delay:${k*.08}s"><span class="rp">${it.pic}</span><span class="rf">${it.front||''}</span><span class="rb">${it.back}</span></button>`).join('')}</div></div>`;
    wire=()=>{let n=0;stage.querySelectorAll('.rv').forEach((b,k)=>b.addEventListener('click',()=>{if(b.classList.contains('on'))return;b.classList.add('on');sfx.ding(k);voice(sl.items[k].v);n++;if(n===sl.items.length)setTimeout(()=>{if(r!==run)return;if(sl.done)stage.querySelector('.bubble').innerHTML=sl.done;confetti(18);ready()},500)}))}}
  if(t==='take'){const a=sl.a,b2=sl.b;html=`<div class="center"><div class="bubble">${sl.text}</div><div class="tapcount">${range(1,a).map(i=>`<button class="tc" aria-label="item ${i}">${P[sl.icon]}</button>`).join('')}</div><div class="eqn" id="eq">${a} − ? = ?</div></div>`;
    wire=()=>{let n=0;stage.querySelectorAll('.tc').forEach(b=>b.addEventListener('click',()=>{if(b.classList.contains('gone')||n>=b2)return;n++;b.classList.add('gone');sfx.pop();$('#eq').innerHTML=`${a} − ${n} = ?`;
      if(n===b2)setTimeout(()=>{if(r!==run)return;$('#eq').innerHTML=`${a} − ${b2} = <b>${a-b2}</b>`;voice('n_'+(a-b2));confetti(18);ready()},500)}))}}

  /* tens and ones: tap the bundles (count on in tens), then the single sticks */
  if(t==='tens'){html=`<div class="center"><div class="bubble">${sl.text}</div><div class="tens big">${range(1,sl.tn).map(i=>`<button class="tb" aria-label="ten">${OBJ('bundle')}</button>`).join('')}${range(1,sl.on).map(i=>`<button class="to" aria-label="one">${OBJ('stick')}</button>`).join('')}</div><div class="bignum" id="bn">&nbsp;</div></div>`;
    wire=()=>{let v=0,left=sl.tn+sl.on;stage.querySelectorAll('.tens button').forEach(b=>b.addEventListener('click',()=>{if(b.classList.contains('on'))return;
      const ten=b.classList.contains('tb');if(!ten&&stage.querySelector('.tb:not(.on)')){sfx.boing();shake(b);return}
      b.classList.add('on');v+=ten?10:1;left--;sfx.ding(10-left);voice('n_'+v);$('#bn').textContent=v;if(!left)setTimeout(()=>{if(r!==run)return;stage.querySelector('.bubble').innerHTML=sl.done;confetti(18);ready()},500)}))}}
  /* shop: pay the exact price by tapping coins */
  if(t==='pay'){html=`<div class="center"><div class="bubble">${sl.text}</div><div class="shop"><div class="goods">${P[sl.item]}<span class="tagp">${money(sl.price)}</span></div><div class="tray" id="tray"></div></div>
      <div class="purse">${sl.coins.map(c=>`<button class="pc" data-c="${c}" aria-label="${money(c)}">${coin(c)}</button>`).join('')}</div><div class="eqn" id="eq">0¢</div></div>`;
    wire=()=>{let tot=0;const tray=$('#tray');stage.querySelectorAll('.pc').forEach(b=>b.addEventListener('click',()=>{if(tot===sl.price)return;const c=+b.dataset.c;tot+=c;
      const sp=document.createElement('span');sp.innerHTML=coin(c);tray.appendChild(sp);sfx.ding(tray.children.length);$('#eq').textContent=money(tot);
      if(tot>sl.price){miss++;sfx.boing();shake(tray);tryAgain();setTimeout(()=>{tot=0;tray.innerHTML='';$('#eq').textContent='0¢'},700)}
      else if(tot===sl.price){setTimeout(()=>{if(r!==run)return;$('#eq').innerHTML=`<b>${money(tot)}</b>. Paid!`;stage.querySelector('.bubble').innerHTML=sl.done;cheer();confetti(24);ready()},400)}}))}}
  /* set the clock: turn the hands until it shows the time */
  if(t==='setclock'){let h=sl.start||12,m=0;html=`<div class="center"><div class="bubble">${sl.text}</div><div class="setc"><div class="cface" id="cf">${clock(h,m)}</div>
      <div class="cbtns"><button class="btn sm" id="hh">Hour hand ↻</button>${sl.m?'<button class="btn sm alt" id="mh">Minute hand ↻</button>':''}</div></div><div class="eqn" id="eq">${tname(h,m)}</div></div>`;
    wire=()=>{const upd=()=>{$('#cf').innerHTML=clock(h,m);$('#eq').textContent=tname(h,m);if(h===sl.h&&m===(sl.m||0)){$('#eq').innerHTML=`<b>${tname(h,m)}</b>`;stage.querySelector('.bubble').innerHTML=sl.done;cheer();confetti(24);ready();$('#hh').disabled=true;const mh=$('#mh');if(mh)mh.disabled=true}};
      $('#hh').addEventListener('click',()=>{h=h%12+1;sfx.click();upd()});const mh=$('#mh');mh&&mh.addEventListener('click',()=>{m=m?0:30;sfx.click();upd()})}}
  /* line up: tap the animal in each position */
  if(t==='pickpos'){html=`<div class="center"><div class="bubble" id="bq">${sl.text}</div><div class="lineup tap">${CAST.slice(0,sl.k).map((n,i)=>`<button data-p="${i+1}">${friend(n)}<b>${ORD[i+1]}</b></button>`).join('')}</div><div class="eqn" id="eq">Tap the <b>${ORD[sl.asks[0]]}</b> animal</div></div>`;
    wire=()=>{let q=0;stage.querySelectorAll('.lineup button').forEach(b=>b.addEventListener('click',()=>{if(q>=sl.asks.length)return;const want=sl.asks[q];
      if(+b.dataset.p!==want){sfx.boing();shake(b);tryAgain();return}b.classList.add('on');sfx.ding(q);voice('o_'+want);q++;
      if(q<sl.asks.length)setTimeout(()=>{if(r!==run)return;$('#eq').innerHTML=`Tap the <b>${ORD[sl.asks[q]]}</b> animal`},500);
      else setTimeout(()=>{if(r!==run)return;$('#eq').innerHTML='<b>Well done!</b>';stage.querySelector('.bubble').innerHTML=sl.done;confetti(24);ready()},500)}))}}
  warm();voice(sl.v);
  stage.innerHTML=top+html.replace('class="center"','class="center lesson"')+nav;wire();
  $('#nxt').addEventListener('click',()=>{sfx.click();if(i===SL.length-1){lessonDone=true;try{localStorage.setItem(C.id+'-lesson','1')}catch(e){}track('tutu_lesson_complete');gameMap()}else lesson(i+1)});
  const bk=$('#bk');bk&&bk.addEventListener('click',()=>{sfx.click();lesson(i-1)});
}
home();
if(SOFT){const bb=document.createElement('img');bb.className='bunbud';bb.src='/images/learn/host/bunny-idle.webp';bb.alt='Bunny';bb.width=368;bb.height=480;game.appendChild(bb);
  game.addEventListener('click',e=>{const t=e.target.closest('.pip,.bunbud');if(!t||t.classList.contains('hop'))return;startAudio();t.classList.add('hop');voice(pick(['p_yay','p_woohoo','p_high5','p_amazing']));
    if(t.classList.contains('bunbud')){t.src='/images/learn/host/bunny-jump.webp';setTimeout(()=>{t.src='/images/learn/host/bunny-idle.webp'},900)}setTimeout(()=>t.classList.remove('hop'),700)})}
