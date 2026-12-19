/* Per-subject look for the Tutu game screen: scenery behind the game and colour overrides. */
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
    css: `.theme-maths{--sky:#1b1446;--sky2:#3e2c93;--grass:#6a4fc8}
.theme-maths .big{color:#fff;text-shadow:0 3px 0 #1d2b53}
.theme-maths .pip path[d^="M36 24"]{fill:#ff9f2e}
.theme-maths .bank{box-shadow:inset 0 10px 0 #5a3fb0}`,
    svg: `${stars}
      <circle cx="132" cy="20" r="9" fill="#ff9f2e"/><circle cx="129" cy="17" r="3" fill="#ffb95e"/><ellipse cx="132" cy="20" rx="15" ry="3.4" fill="none" stroke="#ffd23f" stroke-width="1.2" transform="rotate(-18 132 20)"/>
      <circle cx="24" cy="16" r="7" fill="#fff6c7"/><circle cx="27" cy="14" r="6.4" fill="#231a58"/>
      <g transform="translate(70 22) rotate(35)"><path d="M0-8q4 4 4 10v6h-8V2q0-6 4-10z" fill="#e8eef8"/><circle cy="0" r="1.6" fill="#4cc3ff"/><path d="M-4 6l-3 4h3zM4 6l3 4H4z" fill="#ff6b5b"/><path d="M-2 8h4l-2 5z" fill="#ffd23f"/></g>
      <path d="M0 84 Q40 72 80 82 T160 78 V100 H0Z" fill="#7b5cd6"/>
      <path d="M0 90 Q50 82 100 90 T160 88 V100 H0Z" fill="#5a3fb0"/>
      <g fill="#4a32a0"><ellipse cx="20" cy="93" rx="5" ry="1.6"/><ellipse cx="74" cy="95" rx="7" ry="2"/><ellipse cx="128" cy="94" rx="5" ry="1.6"/></g>`,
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
