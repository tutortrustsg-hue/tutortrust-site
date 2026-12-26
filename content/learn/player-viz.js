/* Animated pictures for the video lessons. Each topic returns { svg, beats }: one narration line per beat.
   In the svg, an element with data-b="k" appears on beat k, data-x="k" leaves on beat k, and a .st group moves to its --tN
   transform on the beat in its data-sN attribute. Board size: 600 x 340. */
window.TTVIZ = (function () {
  "use strict";
  var INK = "#1d2b53", CORAL = "#ff7a59", SUN = "#ffc83d", MINT = "#2fbf9b", PLUM = "#7c5cff", SKY = "#4aa8ff", PINK = "#ff8fb1", SOFT = "#eef3ff";
  function at(o) { var s = ""; for (var k in o) if (o[k] != null && o[k] !== false) s += " " + k + '="' + o[k] + '"'; return s; }
  function on(b, an, d, inner) { return '<g data-b="' + b + '" class="a-' + (an || "pop") + '"' + (d ? ' style="--d:' + (+d).toFixed(2) + 's"' : "") + ">" + inner + "</g>"; }
  function off(b, inner, d) { return '<g data-x="' + b + '"' + (d ? ' style="transition-delay:' + d + 's"' : "") + ">" + inner + "</g>"; }
  /* moves: map of beat -> transform; o = extra style (e.g. transform-origin) */
  function st(map, inner, o) { var ks = Object.keys(map), a = "", c = ""; ks.forEach(function (b, i) { a += " data-s" + (i + 1) + '="' + b + '"'; c += "--t" + (i + 1) + ":" + map[b] + ";"; }); return '<g class="st"' + a + ' style="' + c + (o || "") + '">' + inner + "</g>"; }
  /* fill change on a beat: attributes to add to a shape */
  function fs(map) { var ks = Object.keys(map), a = ' class="fs"', c = ""; ks.forEach(function (b, i) { a += " data-s" + (i + 1) + '="' + b + '"'; c += "--f" + (i + 1) + ":" + map[b] + ";"; }); return a + ' style="' + c + '"'; }
  function R(x, y, w, h, f, rx, ex) { return "<rect" + at({ x: x, y: y, width: w, height: h, rx: rx == null ? 8 : rx, fill: f }) + (ex || "") + "/>"; }
  function C(x, y, r, f, ex) { return "<circle" + at({ cx: x, cy: y, r: r, fill: f }) + (ex || "") + "/>"; }
  function E(x, y, rx, ry, f, ex) { return "<ellipse" + at({ cx: x, cy: y, rx: rx, ry: ry, fill: f }) + (ex || "") + "/>"; }
  function P(d, f, s, w, ex) { return "<path" + at({ d: d, fill: f || "none", stroke: s, "stroke-width": w, "stroke-linecap": s ? "round" : null, "stroke-linejoin": s ? "round" : null }) + (ex || "") + "/>"; }
  function Ln(x1, y1, x2, y2, s, w, ex) { return "<line" + at({ x1: x1, y1: y1, x2: x2, y2: y2, stroke: s || INK, "stroke-width": w || 3, "stroke-linecap": "round" }) + (ex || "") + "/>"; }
  function T(x, y, t, sz, f, ex, an) { return '<text class="tt"' + at({ x: x, y: y, "font-size": sz || 22, fill: f || INK, "text-anchor": an || "middle" }) + (ex || "") + ">" + t + "</text>"; }
  function draw(b, d, s, w, dl) { return '<path data-b="' + b + '" class="a-draw"' + at({ d: d, fill: "none", stroke: s || CORAL, "stroke-width": w || 4, "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1 }) + (dl ? ' style="--d:' + dl + 's"' : "") + "/>"; }
  function lp(cls, inner, dl) { return '<g class="lp ' + cls + '"' + (dl ? ' style="animation-delay:' + (+dl).toFixed(2) + 's"' : "") + ">" + inner + "</g>"; }
  function tag(x, y, t, bg, fg, sz) { sz = sz || 18; var w = t.length * sz * .56 + 22; return R(x - w / 2, y - sz * .95, w, sz * 1.55, bg || SUN, 12) + T(x, y + sz * .22, t, sz, fg || INK); }
  function arrow(x1, y1, x2, y2, c, w) { var a = Math.atan2(y2 - y1, x2 - x1), h = 12; return Ln(x1, y1, x2, y2, c || INK, w || 4) + P("M" + (x2 - h * Math.cos(a - .5)) + " " + (y2 - h * Math.sin(a - .5)) + "L" + x2 + " " + y2 + "L" + (x2 - h * Math.cos(a + .5)) + " " + (y2 - h * Math.sin(a + .5)), "none", c || INK, w || 4); }
  function wedge(cx, cy, r, a0, a1) { var p = function (a) { var t = (a - 90) * Math.PI / 180; return (cx + r * Math.cos(t)).toFixed(1) + " " + (cy + r * Math.sin(t)).toFixed(1); }; return "M" + cx + " " + cy + "L" + p(a0) + "A" + r + " " + r + " 0 " + (a1 - a0 > 180 ? 1 : 0) + " 1 " + p(a1) + "Z"; }
  /* little pictures */
  function cookie(x, y, r) { r = r || 15; return C(x, y, r, "#e3a857") + C(x, y, r * .8, "#eebc6f") + C(x - r * .35, y - r * .25, r * .14, "#6b3f1d") + C(x + r * .3, y - r * .05, r * .14, "#6b3f1d") + C(x - r * .05, y + r * .35, r * .14, "#6b3f1d"); }
  function plate(x, y, w) { return E(x, y, w, w * .3, "#dfe7f5") + E(x, y - 2, w * .78, w * .22, "#fff"); }
  function coin(x, y, r, t, gold) { return C(x, y + 3, r, gold ? "#d99a00" : "#9aa6b8") + C(x, y, r, gold ? SUN : "#d7dee9") + C(x, y, r * .78, "none", ' stroke="' + (gold ? "#f0b400" : "#b8c2d3") + '" stroke-width="2"') + T(x, y + r * .32, t, r * .82, gold ? "#8a5a00" : "#4b5568"); }
  function sweet(x, y, c) { return P("M" + (x - 16) + " " + (y - 6) + "l6 6-6 6z M" + (x + 16) + " " + (y - 6) + "l-6 6 6 6z", c) + C(x, y, 9, c) + C(x - 2.5, y - 3, 2.5, "#fff", ' opacity=".6"'); }
  function star(x, y, r, f) { var p = ""; for (var i = 0; i < 10; i++) { var a = Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r * .45 : r; p += (i ? "L" : "M") + (x + rr * Math.cos(a)).toFixed(1) + " " + (y + rr * Math.sin(a)).toFixed(1); } return P(p + "Z", f || SUN, "#e0a412", 2); }
  function frog(x, y, s) { s = s || 1; return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + E(0, 0, 26, 20, "#5cc46a") + C(-12, -18, 9, "#5cc46a") + C(12, -18, 9, "#5cc46a") + C(-12, -19, 5, "#fff") + C(12, -19, 5, "#fff") + C(-11, -19, 2.6, INK) + C(13, -19, 2.6, INK) + P("M-9 4q9 7 18 0", "none", "#2e7d3a", 2.5) + E(-20, 16, 10, 5, "#4aae57") + E(20, 16, 10, 5, "#4aae57") + "</g>"; }
  function cat(x, y) { return '<g transform="translate(' + x + " " + y + ')">' + E(0, 34, 30, 22, "#f6a04d") + P("M-26-18-30-46-8-28zM26-18 30-46 8-28z", "#f6a04d") + C(0, -6, 30, "#f6a04d") + C(-11, -10, 5, INK) + C(11, -10, 5, INK) + P("M-4 2h8l-4 5z", PINK) + P("M-8 10q8 6 16 0", "none", INK, 2) + Ln(-30, 0, -12, 3, INK, 1.5) + Ln(30, 0, 12, 3, INK, 1.5) + "</g>"; }
  function bird(x, y) { return '<g transform="translate(' + x + " " + y + ')">' + P("M-30 10-48 0-46 18z", "#3b8de0") + C(0, 8, 30, SKY) + E(-6, 14, 16, 10, "#3b8de0") + C(12, -2, 5, INK) + P("M26 4 42 10 26 14z", "#ff9f1c") + E(-6, 40, 3, 8, "#ff9f1c") + E(8, 40, 3, 8, "#ff9f1c") + "</g>"; }
  function fish(x, y, c) { return '<g transform="translate(' + x + " " + y + ')">' + P("M-34 0-56-18-56 18z", c || CORAL) + E(0, 0, 38, 24, c || CORAL) + P("M-10-10q6 10 0 20M2-12q6 12 0 24", "none", "#fff", 2, ' opacity=".6"') + C(20, -5, 5, "#fff") + C(21, -5, 2.5, INK) + "</g>"; }
  function whale(x, y) { return '<g transform="translate(' + x + " " + y + ')">' + lp("lp-rise", P("M14-34v-14M8-44l6 6 6-6", "none", SKY, 3)) + P("M-46 4-66-14-62 18z", "#5b8def") + E(0, 6, 52, 30, "#5b8def") + E(4, 18, 40, 14, "#bcd3ff") + C(26, -2, 4, INK) + P("M18 10q8 5 16 0", "none", INK, 2) + "</g>"; }
  function bottle(x, y, c) { return R(x - 9, y - 46, 18, 12, "#9aa6b8", 3) + R(x - 20, y - 36, 40, 72, c || "#ffb347", 12) + R(x - 20, y - 8, 40, 24, "#fff", 0, ' opacity=".7"'); }
  function tile(x, y, t, c, w, sz) { sz = sz || 26; w = w || t.length * sz * .6 + 26; return R(x - w / 2, y - 26, w, 52, c || "#fff", 14, ' stroke="' + INK + '" stroke-width="3"') + T(x, y + sz * .35, t, sz); }
  function cube(x, y, s) { var h = s * .5, k = s * .866; return P("M" + x + " " + y + "l" + k + " " + h + "l" + -k + " " + h + "l" + -k + " " + -h + "z", "#ffd27a", "#b97a12", 1.5) + P("M" + (x - k) + " " + (y + h) + "l" + k + " " + h + "v" + s + "l" + -k + " " + -h + "z", "#f2a541", "#b97a12", 1.5) + P("M" + x + " " + (y + s) + "l" + k + " " + -h + "v" + s + "l" + -k + " " + h + "z", "#e08a1e", "#b97a12", 1.5); }
  function sun(x, y, r) { return lp("lp-spin", Array.from({ length: 10 }, function (_, i) { return Ln(x, y - r - 6, x, y - r - 18, "#ffb400", 5, ' transform="rotate(' + i * 36 + " " + x + " " + y + ')"'); }).join("")) + C(x, y, r, SUN) + C(x - r * .3, y - r * .1, r * .1, INK) + C(x + r * .3, y - r * .1, r * .1, INK) + P("M" + (x - r * .3) + " " + (y + r * .25) + "q" + r * .3 + " " + r * .25 + " " + r * .6 + " 0", "none", INK, 2.5); }
  function cloud(x, y, s) { s = s || 1; return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + E(0, 0, 46, 22, "#dfe9f7") + E(-24, -8, 24, 20, "#dfe9f7") + E(18, -14, 28, 24, "#dfe9f7") + E(0, 4, 44, 18, "#dfe9f7") + E(-6, -10, 30, 12, "#eef4fc") + "</g>"; }
  function V(svg, beats) { return { svg: svg, beats: beats }; }

  /* ================= MATHS ================= */
  var M = {};
  M.column = function () { var X = [330, 390, 450], s = "";
    [1, 2, 3].forEach(function (b, i) { s += on(b, "fade", 0, off(b + 1, R(X[2 - i] - 27, 62, 54, 196, "#fff3c4", 14))); });
    s += on(0, "up", 0, T(330, 50, "H", 20, "#8a93a6") + T(390, 50, "T", 20, "#8a93a6") + T(450, 50, "O", 20, "#8a93a6") + T(330, 130, "3", 44) + T(390, 130, "4", 44) + T(450, 130, "7", 44) + T(270, 190, "+", 44, CORAL) + T(330, 190, "2", 44) + T(390, 190, "8", 44) + T(450, 190, "5", 44) + Ln(255, 212, 485, 212, INK, 4));
    s += on(1, "pop", .8, T(450, 258, "2", 44, MINT)) + on(1, "drop", 1.3, T(390, 92, "1", 22, CORAL)) + on(2, "pop", .9, T(390, 258, "3", 44, MINT)) + on(2, "drop", 1.4, T(330, 92, "1", 22, CORAL)) + on(3, "pop", .9, T(330, 258, "6", 44, MINT)) + on(3, "up", 1.6, tag(390, 312, "347 + 285 = 632", SUN, INK, 22));
    s += on(0, "left", .4, '<g transform="translate(70 150)">' + R(-40, -60, 80, 120, SOFT, 16) + T(0, -22, "Line", 18) + T(0, 2, "them", 18) + T(0, 26, "up!", 18, CORAL) + "</g>");
    return V(s, ["To add big numbers, line them up: hundreds, tens and ones.", "Start with the ones. 7 plus 5 is 12. Write 2, and carry 1 to the tens.", "Now the tens. 4 plus 8, plus the 1 we carried, is 13. Write 3, and carry 1.", "Last, the hundreds. 3 plus 2 plus 1 is 6. So 347 plus 285 is 632!"]); };
  M.groups = function () { var xs = [90, 230, 370, 510], s = "";
    xs.forEach(function (x, i) { s += on(0, "pop", i * .15, plate(x, 200, 60)); });
    xs.forEach(function (x, i) { [[-24, 186], [24, 186], [0, 166]].forEach(function (p, j) { s += on(1, "drop", (i * 3 + j) * .13, cookie(x + p[0], p[1], 17)); }); });
    xs.forEach(function (x, i) { s += on(2, "pop", i * .55, C(x, 262, 22, [CORAL, MINT, PLUM, SKY][i]) + T(x, 270, (i + 1) * 3, 22, "#fff")); });
    s += on(3, "up", 0, tag(300, 318, "4 × 3 = 12", SUN, INK, 26)) + on(0, "fade", 0, T(300, 60, "4 plates", 26, "#8a93a6"));
    return V(s, ["Multiplying means adding equal groups. Here are 4 plates.", "Let's put 3 cookies on each plate.", "Now count in threes: 3, 6, 9, 12.", "So 4 groups of 3 make 12. 4 times 3 equals 12!"]); };
  M.share = function () { var xs = [90, 230, 370, 510], s = "";
    for (var i = 0; i < 14; i++) { var c = cookie(83 + i * 35, 60, 15); s += on(0, "drop", i * .05, i < 12 ? off(1, c, (i * .12).toFixed(2)) : (lp(i === 12 ? "lp-pulse" : "lp-pulse", c))); }
    xs.forEach(function (x) { s += on(0, "pop", .5, plate(x, 230, 58)); });
    var k = 0; for (var r = 0; r < 3; r++) xs.forEach(function (x) { s += on(1, "drop", (k++) * .12, cookie(x + [-24, 24, 0][r], [216, 216, 196][r], 16)); });
    s += on(2, "pop", 0, P("M472 86 q40 30 0 40", "none", CORAL, 3) + tag(520, 120, "2 left over!", CORAL, "#fff", 18));
    s += on(3, "up", 0, tag(300, 316, "14 ÷ 4 = 3 remainder 2", SUN, INK, 24));
    return V(s, ["We have 14 cookies to share equally between 4 plates.", "Give each plate one cookie at a time. Each plate gets 3.", "2 cookies are left over. They can't be shared equally, so they are the remainder.", "14 divided by 4 is 3, remainder 2."]); };
  M.pizza = function () { var cx = 190, cy = 170, s = on(0, "spin", 0, C(cx, cy, 128, "#e9a24f") + C(cx, cy, 114, "#ffd66b") + C(cx - 40, cy - 50, 9, "#ffe9a8") + C(cx + 50, cy + 30, 7, "#ffe9a8"));
    for (var i = 0; i < 8; i++) { var a = i * 45 * Math.PI / 180; s += draw(1, "M" + cx + " " + cy + "L" + (cx + 128 * Math.sin(a)).toFixed(1) + " " + (cy - 128 * Math.cos(a)).toFixed(1), "#b5651d", 4, (i * .1).toFixed(1)); }
    for (var j = 0; j < 3; j++) s += on(2, "pop", j * .35, '<g transform="translate(' + (Math.sin((j * 45 + 22) * Math.PI / 180) * 18).toFixed(1) + " " + (-Math.cos((j * 45 + 22) * Math.PI / 180) * 18).toFixed(1) + ')">' + P(wedge(cx, cy, 116, j * 45, j * 45 + 45), CORAL, "#fff", 3) + C(cx + Math.sin((j * 45 + 22) * Math.PI / 180) * 70, cy - Math.cos((j * 45 + 22) * Math.PI / 180) * 70, 11, "#c0392b") + "</g>");
    s += on(3, "pop", 0, T(470, 140, "3", 64, CORAL) + Ln(430, 160, 510, 160, INK, 5) + T(470, 222, "8", 64, INK)) + on(3, "left", .6, T(470, 262, "3 of 8 slices", 20, "#5a6479") + T(470, 288, "three eighths", 22, PLUM));
    return V(s, ["Here's a yummy pizza. It's one whole.", "Let's cut it into 8 equal slices.", "Now we take 3 slices.", "We took 3 out of 8 equal slices. That's three eighths! The bottom number tells how many equal parts make the whole."]); };
  M.money = function () { var s = on(0, "left", 0, '<g transform="translate(110 92)">' + P("M-70-28h112l28 28-28 28h-112z", "#fff4d6", "#e0a412", 3) + C(52, 0, 6, "#fff", ' stroke="#e0a412" stroke-width="3"') + T(-14, -2, "Toy car", 18, "#5a6479") + T(-14, 22, "$2.30", 26, INK) + "</g>") + on(0, "left", .4, '<g transform="translate(110 230)">' + R(-80, -38, 160, 76, "#8fd6a8", 10, ' stroke="#3f9c63" stroke-width="3"') + C(0, 0, 22, "#bfeccf") + T(0, 8, "$5", 24, "#1e6b3d") + "</g>");
    s += on(1, "drop", 0, coin(270, 100, 24, "50¢")) + on(1, "drop", .3, coin(330, 100, 21, "20¢")) + on(1, "left", .8, arrow(370, 100, 410, 100, CORAL) + T(475, 108, "$3.00", 26, MINT));
    s += on(2, "drop", 0, coin(270, 196, 26, "$1", 1)) + on(2, "drop", .3, coin(334, 196, 26, "$1", 1)) + on(2, "left", .8, arrow(374, 196, 414, 196, CORAL) + T(479, 204, "$5.00", 26, MINT));
    s += on(3, "up", 0, tag(400, 296, "Change: $2.70", SUN, INK, 26));
    return V(s, ["A toy car costs 2 dollars 30 cents. You pay with a 5 dollar note.", "Count up to find the change. Add 70 cents to make 3 dollars.", "Then add 2 dollars to make 5 dollars.", "70 cents and 2 dollars make 2 dollars 70 cents. That's your change!"]); };
  M.clock = function () { var cx = 180, cy = 170, s = C(cx, cy + 6, 134, "#cfd8ea") + C(cx, cy, 134, "#5b6cff") + C(cx, cy, 120, "#fff");
    for (var i = 1; i <= 12; i++) { var a = i * 30 * Math.PI / 180; s += T((cx + 98 * Math.sin(a)).toFixed(1), (cy - 98 * Math.cos(a) + 8).toFixed(1), i, 22); }
    s += draw(3, "M" + cx + " " + (cy - 112) + "A112 112 0 0 1 " + cx + " " + (cy + 112), MINT, 10);
    var o = "transform-box:view-box;transform-origin:" + cx + "px " + cy + "px;transition-duration:1.6s";
    s += st({ 1: "rotate(7.5deg)", 2: "rotate(15deg)" }, Ln(cx, cy, cx, cy - 58, INK, 9, ' transform="rotate(270 ' + cx + " " + cy + ')"'), o) + st({ 1: "rotate(90deg)", 2: "rotate(180deg)" }, Ln(cx, cy, cx, cy - 92, CORAL, 6), o) + C(cx, cy, 9, INK);
    s += on(0, "up", 0, off(1, T(460, 130, "9:00", 52) + T(460, 170, "9 o'clock", 22, "#5a6479"))) + on(1, "up", .8, off(2, T(460, 130, "9:15", 52) + T(460, 170, "quarter past 9", 22, "#5a6479"))) + on(2, "up", .8, T(460, 130, "9:30", 52) + T(460, 170, "half past 9", 22, "#5a6479")) + on(3, "pop", .9, tag(460, 240, "30 minutes", MINT, "#fff", 24));
    return V(s, ["The short hand shows the hour. The long hand shows the minutes. It's 9 o'clock.", "The long hand moves to the 3. Now it's 9:15, quarter past 9.", "It moves on to the 6. Now it's 9:30, half past 9.", "From 9 o'clock to half past 9, the long hand went halfway round. That's 30 minutes!"]); };
  M.measure = function () { var s = "", r = R(40, 28, 240, 34, SUN, 4, ' stroke="#e0a412" stroke-width="2"'); for (var i = 0; i <= 20; i++) r += Ln(40 + i * 12, 28, 40 + i * 12, i % 5 ? 38 : 46, "#8a5a00", 2);
    s += on(0, "left", 0, r) + on(0, "up", .5, T(430, 54, "1 m = 100 cm", 30));
    s += on(1, "drop", 0, '<g transform="translate(0 -62)">' + P("M120 170h80l16 46h-112z", "#8d99ae") + C(160, 158, 12, "none", ' stroke="#8d99ae" stroke-width="6"') + T(160, 204, "1 kg", 20, "#fff") + "</g>") + on(1, "up", .5, T(430, 142, "1 kg = 1000 g", 30));
    s += on(2, "pop", 0, bottle(160, 236, SKY)) + on(2, "up", .5, T(430, 244, "1 ℓ = 1000 ml", 30)) + on(3, "fade", 0, R(20, 292, 560, 40, "#fff3c4", 12) + T(300, 320, "2 m 35 cm = 200 cm + 35 cm = 235 cm", 22, INK));
    return V(s, ["1 metre is the same as 100 centimetres.", "1 kilogram is the same as 1000 grams.", "1 litre is the same as 1000 millilitres.", "So 2 metres 35 centimetres is 235 centimetres. Change to the same unit before you add or subtract!"]); };
  M.area = function () { var x0 = 175, y0 = 40, c = 50, s = "";
    for (var i = 0; i < 15; i++) s += on(1, "pop", i * .12, R(x0 + (i % 5) * c + 3, y0 + Math.floor(i / 5) * c + 3, c - 6, c - 6, ["#ffd66b", "#ffb59e", "#b9e8d8", "#d3c8ff"][i % 4], 8));
    s += draw(0, "M" + x0 + " " + y0 + "h250v150h-250z", INK, 4) + on(0, "fade", .6, T(300, y0 + 182, "5 cm", 22) + T(x0 - 34, y0 + 82, "3 cm", 22));
    s += on(2, "up", 0, tag(300, 268, "Area = 5 × 3 = 15 cm²", SUN, INK, 24)) + draw(3, "M" + x0 + " " + y0 + "h250v150h-250z", CORAL, 9) + on(3, "up", .9, tag(300, 320, "Perimeter = 5 + 3 + 5 + 3 = 16 cm", "#ffd9cf", INK, 21));
    return V(s, ["Here's a rectangle. It's 5 centimetres long and 3 centimetres wide.", "Area is the space inside. Fill it with 1 centimetre squares. There are 15 squares!", "The quick way: length times breadth. 5 times 3 equals 15 square centimetres.", "Perimeter is the distance all the way around: 5 plus 3 plus 5 plus 3 equals 16 centimetres."]); };
  M.factors = function () { var s = "", col = [CORAL, SUN, MINT, PLUM, SKY, PINK];
    for (var i = 0; i < 12; i++) { var bx = 52 + i * 45, by = 70, a = [213 + (i % 4) * 58, 120 + Math.floor(i / 4) * 52], b = [155 + (i % 6) * 58, 140 + Math.floor(i / 6) * 58];
      s += on(0, "drop", i * .06, st({ 1: "translate(" + (a[0] - bx) + "px," + (a[1] - by) + "px)", 2: "translate(" + (b[0] - bx) + "px," + (b[1] - by) + "px)" }, C(bx, by, 19, col[i % 6]) + C(bx - 6, by - 6, 5, "#fff", ' opacity=".5"'), ";transition-delay:" + (i * .04).toFixed(2) + "s")); }
    s += on(0, "fade", .9, off(1, T(300, 130, "1 × 12 = 12", 26))) + on(1, "up", 1.2, off(2, tag(300, 300, "3 × 4 = 12", SUN, INK, 26))) + on(2, "up", 1.2, off(3, tag(300, 300, "2 × 6 = 12", SUN, INK, 26))) + on(3, "up", 0, tag(300, 300, "Factors of 12: 1, 2, 3, 4, 6, 12", "#d3c8ff", INK, 22));
    return V(s, ["Here are 12 balls in a row. 1 row of 12, so 1 and 12 are factors of 12.", "Let's make 3 rows of 4. 3 times 4 is 12, so 3 and 4 are factors too!", "Or 2 rows of 6. So 2 and 6 are factors.", "The factors of 12 are 1, 2, 3, 4, 6 and 12. And 12 is a multiple of each of them."]); };
  M.areamul = function () { var s = draw(0, "M110 70h345v130h-345z", INK, 4) + on(0, "fade", .5, T(282, 55, "23", 26) + T(85, 142, "4", 26));
    s += draw(1, "M410 70v130", CORAL, 5) + on(1, "pop", .6, T(260, 228, "20", 24, CORAL) + T(432, 228, "3", 24, CORAL)) + on(2, "fade", 0, R(112, 72, 296, 126, "#ffd9cf", 4) + T(260, 144, "20 × 4 = 80", 28)) + on(2, "fade", .7, R(412, 72, 41, 126, "#b9e8d8", 4) + T(432, 270, "3 × 4 = 12", 22, MINT));
    s += on(3, "up", 0, tag(300, 316, "80 + 12 = 92", SUN, INK, 28));
    return V(s, ["Let's multiply 23 by 4. Picture a rectangle, 23 long and 4 wide.", "Split 23 into 20 and 3. Big numbers are easier in parts!", "20 times 4 is 80. 3 times 4 is 12.", "Add the parts: 80 plus 12 equals 92. So 23 times 4 is 92!"]); };
  M.set = function () { var s = "", gx = [90, 230, 370, 510], col = [CORAL, SUN, MINT, PLUM];
    gx.forEach(function (x, g) { s += on(1, "pop", g * .15, R(x - 62, 150, 124, 64, "#fff", 18, ' stroke="#c5cfe2" stroke-width="3" stroke-dasharray="8 7"' + (g < 3 ? fs({ 2: "#fff3c4" }) : ""))); });
    for (var i = 0; i < 12; i++) { var bx = 60 + i * 44, by = 70, g = Math.floor(i / 3), tx = gx[g] - 38 + (i % 3) * 38, ty = 182; s += on(0, "drop", i * .06, st({ 1: "translate(" + (tx - bx) + "px," + (ty - by) + "px)" }, sweet(bx, by, col[i % 4]), ";transition-delay:" + (.4 + i * .06).toFixed(2) + "s")); }
    s += draw(2, "M30 232h420", CORAL, 6) + on(2, "up", .5, T(240, 262, "3 groups of 3 = 9", 24, CORAL)) + on(3, "up", 0, tag(300, 312, "3/4 of 12 = 9", SUN, INK, 28));
    return V(s, ["What is three quarters of 12 sweets?", "Quarters means 4 equal groups. Share the 12 sweets into 4 groups. Each group has 3.", "Three quarters means 3 of those groups. 3 groups of 3 is 9.", "So three quarters of 12 is 9!"]); };
  M.mixed = function () { var s = "", P2 = [[160, 150], [430, 150]];
    P2.forEach(function (p, k) { s += on(0, "spin", k * .3, C(p[0], p[1], 104, "#e9a24f") + C(p[0], p[1], 92, "#ffd66b") + Ln(p[0], p[1] - 104, p[0], p[1] + 104, "#b5651d", 4) + Ln(p[0] - 104, p[1], p[0] + 104, p[1], "#b5651d", 4)); });
    for (var i = 0; i < 4; i++) s += on(1, "pop", i * .3, P(wedge(160, 150, 92, i * 90, i * 90 + 90), CORAL, "#fff", 3));
    for (var j = 0; j < 3; j++) s += on(2, "pop", j * .3, P(wedge(430, 150, 92, j * 90, j * 90 + 90), CORAL, "#fff", 3));
    s += on(1, "up", 1.3, T(160, 286, "4 quarters = 1 whole", 20, MINT)) + on(2, "up", 1, T(430, 286, "3 quarters", 20, MINT)) + on(3, "up", 0, tag(300, 322, "7/4 = 1 and 3/4", SUN, INK, 24));
    return V(s, ["Here are pizzas cut into quarters. We have 7 quarters. Seven quarters is an improper fraction.", "4 quarters fill one whole pizza.", "The other 3 quarters make three quarters of a pizza.", "So seven quarters equals 1 and three quarters!"]); };
  M.tenths = function () { var s = "", x0 = 60, w = 48;
    for (var i = 0; i < 10; i++) s += on(0, "pop", i * .05, R(x0 + i * w + 2, 60, w - 4, 52, "#e9eef7", 6, fs({ 1: i < 3 ? SKY : "#e9eef7", 2: i < 7 ? SKY : "#e9eef7" })));
    s += on(0, "fade", .4, Ln(x0, 220, x0 + 480, 220, INK, 4)); for (var k = 0; k <= 10; k++) s += on(0, "fade", .5, Ln(x0 + k * w, 210, x0 + k * w, 230, INK, 3) + T(x0 + k * w, 258, k === 0 ? "0" : k === 10 ? "1" : "0." + k, 16, "#5a6479"));
    s += draw(1, "M" + x0 + " 205Q" + (x0 + 72) + " 140 " + (x0 + 144) + " 205", MINT, 4) + draw(2, "M" + (x0 + 144) + " 205Q" + (x0 + 240) + " 130 " + (x0 + 336) + " 205", MINT, 4);
    s += st({ 1: "translate(144px,0)", 2: "translate(336px,0)" }, frog(x0, 192, .8), ";transition-duration:1.2s") + on(3, "up", 0, tag(300, 312, "0.7 > 0.3", SUN, INK, 28));
    return V(s, ["Between 0 and 1, we can cut 10 equal parts. Each part is one tenth, or 0.1.", "Froggy hops 3 tenths. That's 0.3!", "Now Froggy hops on to 7 tenths. That's 0.7, the same as 7 out of 10.", "0.7 is more than 0.3, because 7 tenths is more than 3 tenths."]); };
  M.round = function () { var s = "", x0 = 80, w = 44; s += on(0, "fade", 0, Ln(x0, 200, x0 + 440, 200, INK, 4));
    for (var k = 0; k <= 10; k++) s += on(0, "fade", .2, Ln(x0 + k * w, 190, x0 + k * w, 210, INK, k % 5 ? 2 : 4) + T(x0 + k * w, 240, 40 + k, k % 5 ? 15 : 22, k % 5 ? "#8a93a6" : INK));
    s += on(1, "pop", 0, R(x0 + 5 * w - 4, 120, 8, 80, CORAL, 4) + tag(x0 + 5 * w, 106, "halfway: 45", "#ffd9cf", INK, 17));
    s += on(0, "drop", .6, st({ 2: "translate(" + 3 * w + "px,0)" }, C(x0 + 7 * w, 176, 16, MINT) + T(x0 + 7 * w, 182, "47", 14, "#fff"), ";transition-duration:1.4s"));
    s += on(3, "drop", 0, st({ 3: "translate(" + -3 * w + "px,0)" }, C(x0 + 3 * w, 176, 16, PLUM) + T(x0 + 3 * w, 182, "43", 14, "#fff"), ";transition-duration:1.4s;transition-delay:.8s"));
    s += on(2, "up", .8, T(x0 + 10 * w, 290, "47 → 50", 24, MINT)) + on(3, "up", 1.6, T(x0, 290, "43 → 40", 24, PLUM));
    return V(s, ["Let's round 47 to the nearest ten. It's between 40 and 50.", "The halfway mark is 45. 47 is past halfway.", "So 47 rounds up to 50!", "But 43 is before halfway, so it rounds down to 40."]); };
  M.angle = function () { var cx = 300, cy = 220, o = "transform-box:view-box;transform-origin:" + cx + "px " + cy + "px;transition-duration:1.4s", s = "";
    s += on(1, "pop", 1.2, R(cx, cy - 30, 30, 30, "none", 0, ' stroke="' + CORAL + '" stroke-width="4"') + T(cx + 120, cy - 120, "90°", 30, CORAL)) + on(2, "fade", 1.2, P("M" + (cx + 50) + " " + cy + "A50 50 0 0 0 " + (cx - 50) + " " + cy, "none", MINT, 6) + T(cx - 130, cy - 40, "180°", 30, MINT));
    s += on(3, "fade", 1.2, C(cx, cy, 64, "none", ' stroke="' + PLUM + '" stroke-width="6" stroke-dasharray="10 8"') + T(cx, cy + 100, "360°: a full turn", 26, PLUM));
    s += Ln(cx, cy, cx + 200, cy, INK, 10) + st({ 1: "rotate(-90deg)", 2: "rotate(-180deg)", 3: "rotate(-360deg)" }, Ln(cx, cy, cx + 180, cy, SKY, 10) + C(cx + 180, cy, 10, SKY), o) + C(cx, cy, 12, INK);
    return V(s, ["An angle is a turn. Here's an arm pointing to the right.", "Turn it a quarter turn. That's a right angle, 90 degrees!", "A half turn makes a straight line. That's 180 degrees.", "A full turn brings it all the way round: 360 degrees!"]); };
  M.ops = function () { var s = "", rules = [["1", "Brackets", CORAL], ["2", "× and ÷", MINT], ["3", "+ and −", PLUM]];
    rules.forEach(function (r, i) { s += on(0, "left", i * .3, R(14, 70 + i * 70, 150, 52, "#fff", 14, ' stroke="' + r[2] + '" stroke-width="3"') + C(42, 96 + i * 70, 16, r[2]) + T(42, 103 + i * 70, r[0], 20, "#fff") + T(112, 103 + i * 70, r[1], 19)); });
    s += on(0, "up", .9, '<text class="tt" x="390" y="80" font-size="36" text-anchor="middle" fill="' + INK + '">8 + 2 × <tspan' + fs({ 1: CORAL }) + ">(6 − 1)</tspan></text>");
    s += on(1, "up", .6, '<text class="tt" x="390" y="150" font-size="36" text-anchor="middle" fill="' + INK + '">8 + <tspan' + fs({ 2: MINT }) + ">2 × 5</tspan></text>") + on(2, "up", .6, '<text class="tt" x="390" y="220" font-size="36" text-anchor="middle" fill="' + INK + '"><tspan' + fs({ 3: PLUM }) + ">8 + 10</tspan></text>") + on(3, "pop", .6, tag(390, 290, "= 18", SUN, INK, 36));
    return V(s, ["When a sum has many operations, follow the order: brackets first, then times and divide, then add and subtract.", "Brackets first: 6 minus 1 is 5.", "Next, multiply: 2 times 5 is 10.", "Last, add: 8 plus 10 equals 18!"]); };
  M.fracmul = function () { var s = "", x0 = 90, w = 70;
    for (var i = 0; i < 6; i++) s += on(0, "pop", i * .06, R(x0 + i * w, 90, w, 80, "#fff", 0, ' stroke="#c5cfe2" stroke-width="2"' + fs({ 1: i < 4 ? "#b9e8d8" : "#fff", 2: i < 2 ? CORAL : i < 4 ? "#b9e8d8" : "#fff" })));
    s += on(0, "fade", .4, Ln(x0 + 140, 84, x0 + 140, 176, INK, 5) + Ln(x0 + 280, 84, x0 + 280, 176, INK, 5) + R(x0, 90, 420, 80, "none", 0, ' stroke="' + INK + '" stroke-width="5"') + T(300, 70, "1 whole", 20, "#5a6479"));
    s += on(1, "up", .3, P("M" + x0 + " 190q140 30 280 0", "none", MINT, 4) + T(x0 + 140, 228, "2/3", 28, MINT)) + on(2, "up", .3, P("M" + x0 + " 80q70-30 140 0", "none", CORAL, 4) + T(x0 + 70, 46, "1/2 of 2/3", 22, CORAL));
    s += on(3, "up", 0, tag(300, 296, "1/2 × 2/3 = 2/6 = 1/3", SUN, INK, 26));
    return V(s, ["This bar is one whole, cut into thirds.", "Shade two thirds.", "Now take half of the two thirds. That's this part.", "It's 2 out of 6 equal parts, which is one third. So one half times two thirds equals one third!"]); };
  M.pv = function () { var H = [["Tens", 150], ["Ones", 250], ["Tenths", 350], ["Hundredths", 450], ["Thousandths", 550]], s = "";
    H.forEach(function (h) { s += on(0, "fade", 0, R(h[1] - 46, 60, 92, 170, "#f6f9ff", 12) + T(h[1], 86, h[0], h[0].length > 8 ? 13 : 16, "#5a6479")); });
    s += on(0, "pop", .3, C(300, 196, 8, CORAL));
    [["3", 250], ["4", 350], ["5", 450]].forEach(function (d, i) { s += on(0, "drop", .4 + i * .2, st({ 1: "translate(-100px,0)", 2: "translate(100px,0)" }, R(d[1] - 30, 130, 60, 76, [CORAL, MINT, PLUM][i], 14) + T(d[1], 186, d[0], 50, "#fff"), ";transition-duration:1.2s")); });
    s += on(2, "pop", 1, R(220, 130, 60, 76, "#9aa6b8", 14) + T(250, 186, "0", 50, "#fff"));
    s += on(0, "up", .9, off(1, tag(300, 290, "3.45", SUN, INK, 30))) + on(1, "up", 1.2, off(2, tag(300, 290, "3.45 × 10 = 34.5", SUN, INK, 28))) + on(2, "up", 1.2, off(3, tag(300, 290, "34.5 ÷ 100 = 0.345", SUN, INK, 28))) + on(3, "up", 0, tag(300, 290, "The point stays. The digits move!", "#d3c8ff", INK, 22));
    return V(s, ["Here's 3.45: 3 ones, 4 tenths and 5 hundredths.", "Times 10: every digit moves one place to the left. 3.45 times 10 is 34.5.", "Divide by 100: the digits move two places to the right. 34.5 divided by 100 is 0.345.", "The decimal point stays still. The digits do the moving!"]); };
  M.pct = function () { var s = "";
    for (var i = 0; i < 100; i++) s += on(0, "pop", (i % 10 + Math.floor(i / 10)) * .02, R(30 + (i % 10) * 22, 30 + Math.floor(i / 10) * 22, 20, 20, "#e9eef7", 3, i < 15 ? fs({ 1: CORAL }) : ""));
    s += on(1, "up", 1.2, T(140, 272, "15 out of 100", 22) + T(140, 304, "= 15%", 30, CORAL));
    var bar = R(300, 90, 260, 54, "#e9eef7", 10) + T(430, 126, "$80", 24, "#5a6479"); s += on(2, "left", 0, bar) + on(2, "grow", .9, R(300, 90, 39, 54, CORAL, 10)) + on(2, "fade", 1.4, T(320, 172, "15%", 22, CORAL));
    s += on(3, "up", 0, tag(430, 230, "15/100 × 80 = 12", SUN, INK, 24) + T(430, 280, "15% of $80 = $12", 24, MINT));
    return V(s, ["Percent means out of 100. This grid has 100 squares.", "Shade 15 squares. That's 15 out of 100, or 15 percent.", "To find 15 percent of 80 dollars, think of the 80 dollars cut into 100 tiny parts, and take 15 of them.", "15 hundredths of 80 is 12. So 15 percent of 80 dollars is 12 dollars!"]); };
  M.ratio = function () { var s = on(0, "left", 0, T(70, 92, "Ali", 26)) + on(1, "left", 0, T(70, 172, "Ben", 26)), u = 82;
    for (var i = 0; i < 2; i++) s += on(0, "pop", .3 + i * .3, R(120 + i * u, 60, u, 50, "#ffd9cf", 6, ' stroke="' + CORAL + '" stroke-width="3"'));
    for (var j = 0; j < 3; j++) s += on(1, "pop", .3 + j * .3, R(120 + j * u, 140, u, 50, "#b9e8d8", 6, ' stroke="' + MINT + '" stroke-width="3"'));
    s += on(2, "fade", 0, P("M380 58q30 0 30 30v40q0 8 12 8-12 0-12 8v40q0 30-30 30", "none", PLUM, 4) + T(500, 132, "5 units", 22, PLUM) + T(500, 162, "= $50", 28, PLUM));
    for (var k = 0; k < 5; k++) s += on(3, "pop", k * .15, T(120 + (k < 2 ? k : k - 2) * u + u / 2, k < 2 ? 92 : 172, "$10", 22));
    s += on(3, "up", 1, tag(300, 280, "1 unit = $10, Ben = 3 units = $30", SUN, INK, 22));
    return V(s, ["Ali and Ben share 50 dollars in the ratio 2 to 3. Ali gets 2 units.", "Ben gets 3 units.", "Altogether there are 5 units, worth 50 dollars.", "So 1 unit is 10 dollars. Ben gets 3 units: 30 dollars!"]); };
  M.unitary = function () { var s = "";
    for (var i = 0; i < 3; i++) s += on(0, "drop", i * .2, bottle(70 + i * 56, 110, "#ffb347")); s += on(0, "pop", .8, tag(260, 100, "$12", SUN, INK, 26));
    s += on(1, "left", 0, arrow(320, 100, 380, 100, CORAL) + T(350, 82, "÷ 3", 20, CORAL)) + on(1, "pop", .6, bottle(430, 110, "#ffb347") + tag(510, 100, "$4", "#b9e8d8", INK, 26));
    for (var j = 0; j < 5; j++) s += on(2, "drop", j * .15, bottle(70 + j * 56, 260, "#ffb347")); s += on(2, "left", .9, arrow(350, 250, 410, 250, CORAL) + T(380, 232, "× 5", 20, CORAL) + tag(480, 250, "$20", SUN, INK, 26));
    s += on(3, "up", 0, T(300, 330, "Find 1 first!", 26, PLUM));
    return V(s, ["3 bottles of juice cost 12 dollars.", "First find the cost of 1 bottle: 12 divided by 3 is 4 dollars.", "Now 5 bottles: 5 times 4 is 20 dollars.", "That's the trick for rate questions: find the value of 1 first!"]); };
  M.tri = function () { var s = on(1, "fade", 0, R(150, 50, 300, 200, "#fff", 0, ' stroke="#9aa6b8" stroke-width="3" stroke-dasharray="10 8"'));
    s += on(2, "pop", 0, P("M150 250 300 50 150 50z", "#d3c8ff") + P("M450 250 300 50 450 50z", "#b9e8d8"));
    s += on(0, "pop", 0, P("M150 250 300 50 450 250z", SUN, "#e0a412", 3)) + on(0, "fade", .6, Ln(300, 50, 300, 250, CORAL, 3, ' stroke-dasharray="8 6"') + T(300, 280, "base 6 cm", 22) + T(338, 160, "4 cm", 20, CORAL));
    s += on(1, "up", .6, T(520, 160, "6 × 4", 22, "#5a6479") + T(520, 188, "= 24", 22, "#5a6479")) + on(3, "up", 0, tag(300, 318, "½ × 6 × 4 = 12 cm²", SUN, INK, 26));
    return V(s, ["Here's a triangle. Its base is 6 centimetres, and its height is 4 centimetres.", "Draw a rectangle around it: 6 by 4. The rectangle's area is 24 square centimetres.", "Look! The two corner pieces together make a triangle the same size. So the triangle is half of the rectangle.", "Area of a triangle equals half times base times height. Half of 6 times 4 is 12 square centimetres!"]); };
  M.cubes = function () { var s = draw(0, "M300 120l119.5 69-79.7 46-119.5-69z", "#9aa6b8", 3), sz = 46, k = 0;
    [0, 1].forEach(function (z) { for (var d = 0; d <= 3; d++) for (var i = 0; i < 3; i++) { var j = d - i; if (j < 0 || j > 1) continue; s += on(z + 1, "drop", (k++ % 6) * .2, cube(300 + (i - j) * sz * .866, 120 + (i + j) * sz * .5 - z * sz, sz)); } });
    s += on(3, "fade", 0, T(410, 270, "3 cm", 20) + T(200, 252, "2 cm", 20) + T(140, 150, "2 cm", 20)) + on(3, "up", .4, tag(300, 318, "3 × 2 × 2 = 12 cm³", SUN, INK, 26));
    return V(s, ["Volume is how much space a solid takes up. Let's build a cuboid with 1 centimetre cubes.", "First layer: 3 cubes long and 2 cubes wide. That's 6 cubes.", "Add a second layer: 6 more cubes. 12 cubes altogether!", "The quick way: length times breadth times height. 3 times 2 times 2 is 12 cubic centimetres."]); };
  M.average = function () { var X = [150, 300, 450], H = [2, 6, 4], bh = 34, base = 280, s = on(0, "fade", 0, Ln(60, base + 2, 540, base + 2, INK, 4)), col = [CORAL, MINT, PLUM];
    X.forEach(function (x, t) { for (var i = 0; i < H[t]; i++) { var blk = R(x - 34, base - (i + 1) * bh, 68, bh - 4, col[t], 6);
      if (t === 1 && i >= 4) { var ty = base - (i - 2 + 1) * bh; s += on(0, "drop", (t * 6 + i) * .06, st({ 2: "translate(-150px," + (ty - (base - (i + 1) * bh)) + "px)" }, blk, ";transition-duration:1.3s;transition-delay:" + ((i - 4) * .5) + "s")); }
      else s += on(0, "drop", (t * 6 + i) * .06, blk); } });
    s += on(1, "up", 0, tag(300, 40, "2 + 6 + 4 = 12", SUN, INK, 24)) + on(2, "fade", 1.6, Ln(70, base - 4 * bh - 2, 530, base - 4 * bh - 2, CORAL, 3, ' stroke-dasharray="10 8"')) + on(3, "up", 0, tag(300, 324, "Average = 12 ÷ 3 = 4", "#d3c8ff", INK, 24));
    return V(s, ["These towers have 2, 6 and 4 blocks. What's the average?", "First, add them all: 2 plus 6 plus 4 is 12 blocks.", "Now share them out evenly between the 3 towers. Each tower gets 4!", "Average equals total divided by how many: 12 divided by 3 equals 4."]); };
  M.balance = function () { var s = on(0, "fade", 0, P("M300 140 270 300h60z", "#9aa6b8") + R(240, 296, 120, 14, "#9aa6b8", 6)), w = function (x, y) { return C(x, y, 11, SKY) + T(x, y + 5, "1", 13, "#fff"); };
    var beam = R(100, 134, 400, 12, "#5a6479", 6) + Ln(140, 146, 140, 196, "#9aa6b8", 2) + Ln(460, 146, 460, 196, "#9aa6b8", 2) + P("M76 196h128q-64 30-128 0z", "#cfd8ea") + P("M396 196h128q-64 30-128 0z", "#cfd8ea") + R(84, 150, 44, 44, PLUM, 8) + T(106, 180, "x", 26, "#fff");
    for (var i = 0; i < 3; i++) beam += off(1, w(146 + i * 24, 183), (i * .15).toFixed(2));
    for (var j = 0; j < 10; j++) { var c = w(416 + (j % 5) * 23, 183 - Math.floor(j / 5) * 24); beam += j < 3 ? off(1, c, (j * .15).toFixed(2)) : c; }
    s += lp("lp-bob", beam) + on(1, "up", .6, T(300, 60, "Take 3 away from both sides", 22, CORAL)) + on(2, "pop", 0, tag(300, 104, "x = 7", SUN, INK, 30)) + on(3, "up", 0, T(300, 336, "Check: 7 + 3 = 10", 22, MINT));
    return V(s, ["Algebra is like a balance. x plus 3 weighs the same as 10.", "Take away 3 from both sides. It still balances!", "Now x is on its own, and it balances 7. So x equals 7!", "Check: 7 plus 3 is 10. Correct!"]); };
  M.pctchange = function () { var s = on(0, "left", 0, R(80, 90, 320, 64, SKY, 10) + T(240, 132, "$80", 28, "#fff"));
    s += on(1, "grow", 0, R(402, 90, 80, 64, CORAL, 10)) + on(1, "fade", .5, T(442, 132, "$20", 22, "#fff") + T(442, 76, "+25%", 22, CORAL));
    s += draw(2, "M80 178h402", PLUM, 5) + on(2, "up", .6, T(281, 210, "New price: $100", 26, PLUM)) + on(3, "up", 0, tag(300, 290, "Always compare with the starting amount", SUN, INK, 20));
    return V(s, ["A toy costs 80 dollars. The price goes up by 25 percent.", "25 percent of 80 is 20 dollars. Add it on!", "The new price is 80 plus 20: 100 dollars.", "Percentage change is always worked out from the starting amount, the old price."]); };
  M.circle = function () { var cx = 170, cy = 150, r = 75, s = draw(0, "M" + cx + " " + (cy - r) + "a" + r + " " + r + " 0 1 1 -.1 0", PLUM, 6) + on(0, "pop", .8, C(cx, cy, 6, INK));
    s += on(1, "fade", 0, lp("lp-spin", Ln(cx, cy, cx + r, cy, CORAL, 5) + C(cx + r, cy, 6, CORAL))) + on(1, "up", .4, T(430, 90, "radius = 5 cm", 26, CORAL));
    s += on(2, "fade", 0, Ln(cx - r, cy, cx + r, cy, MINT, 5)) + on(2, "up", .4, T(430, 140, "diameter = 10 cm", 26, MINT)) + draw(3, "M70 300h471", PLUM, 8) + on(3, "up", 1, tag(430, 200, "C ≈ 3.14 × 10 = 31.4 cm", SUN, INK, 22));
    return V(s, ["Here's a circle. Every point on it is the same distance from the centre.", "That distance is the radius. Let's say it's 5 centimetres.", "The diameter goes right across, through the centre. It's 2 radiuses: 10 centimetres.", "Unroll the circle, and you get the circumference: about 3.14 times the diameter. That's 31.4 centimetres!"]); };
  M.speed = function () { var s = on(0, "fade", 0, R(30, 200, 540, 48, "#5a6479", 10) + Ln(40, 224, 560, 224, "#fff", 3, ' stroke-dasharray="20 16"'));
    [0, 80, 160, 240].forEach(function (k, i) { s += on(0, "fade", .3, Ln(60 + i * 160, 248, 60 + i * 160, 262, INK, 3) + T(60 + i * 160, 286, k + " km", 18)); });
    var car = R(28, 160, 70, 30, CORAL, 10) + R(42, 144, 40, 22, "#ffb59e", 8) + C(46, 192, 10, INK) + C(82, 192, 10, INK);
    s += st({ 1: "translate(160px,0)", 2: "translate(480px,0)" }, car, ";transition-duration:2s");
    s += on(1, "pop", 1.2, off(2, tag(220, 110, "1 h", "#b9e8d8", INK, 22))) + on(2, "pop", 2, tag(540, 110, "3 h", "#b9e8d8", INK, 22)) + on(3, "up", 0, tag(300, 40, "240 km ÷ 3 h = 80 km/h", SUN, INK, 24));
    return V(s, ["A car is going on a trip of 240 kilometres.", "In 1 hour, it travels 80 kilometres.", "After 3 hours, it has gone all 240 kilometres.", "Speed is distance divided by time: 240 divided by 3 is 80 kilometres per hour."]); };
  M.remainder = function () { var s = "", x0 = 80, w = 110;
    for (var i = 0; i < 4; i++) s += on(0, "pop", i * .12, R(x0 + i * w, 100, w, 70, "#fff", 0, ' stroke="' + INK + '" stroke-width="3"' + fs(i === 0 ? { 1: CORAL } : i < 3 ? { 3: MINT } : {})));
    s += on(1, "up", .5, T(x0 + 55, 90, "books", 20, CORAL)) + on(2, "fade", 0, P("M" + (x0 + w) + " 190q165 30 330 0", "none", PLUM, 4) + T(x0 + 275, 232, "remainder: 3 parts", 22, PLUM)) + on(3, "up", .5, T(x0 + 220, 90, "food", 20, MINT)) + on(3, "up", 1.2, tag(300, 300, "1 part is left", SUN, INK, 24));
    return V(s, ["Mum has some money. She spends one quarter on books. Draw a bar in 4 equal parts.", "One part goes to books.", "3 parts are left. That's the remainder.", "She spends two thirds of the remainder on food: 2 of the 3 parts. Only 1 part is left!"]); };

  /* ================= SCIENCE ================= */
  var S = {};
  S.animals = function () { var xs = [90, 230, 370, 510], pics = [cat(90, 120), bird(230, 116), fish(370, 128), whale(510, 128)], s = "";
    pics.forEach(function (p, i) { s += on(0, "drop", i * .25, lp("lp-bob", p, i * .3)); });
    ["fur", "feathers", "scales", "smooth skin"].forEach(function (t, i) { s += on(1, "up", i * .3, T(xs[i], 206, t, 20, "#5a6479")); });
    [["MAMMAL", CORAL], ["BIRD", SKY], ["FISH", MINT]].forEach(function (t, i) { s += on(2, "pop", i * .4, tag(xs[i], 250, t[0], t[1], "#fff", 18)); });
    s += on(2, "pop", 1.3, off(3, tag(510, 250, "?", "#cfd8ea", INK, 20))) + on(3, "pop", .3, tag(510, 250, "MAMMAL!", CORAL, "#fff", 18)) + on(3, "up", .9, T(510, 296, "lungs + gives birth", 16, CORAL));
    return V(s, ["Animals can be sorted into groups by what they have in common.", "Look at their body coverings: fur, feathers, scales or smooth skin.", "Cats have fur and give birth to young: mammals. Birds have feathers and lay eggs. Fish have scales and breathe with gills.", "And the whale? It lives in water, but it breathes with lungs and gives birth to its young. It's a mammal!"]); };
  S.materials = function () { var s = "";
    s += on(0, "drop", 0, P("M60 70q30-34 60 0l20 120h-100z", SUN, "#e0a412", 3) + P("M78 70q12-14 24 0", "none", "#e0a412", 3)) + on(0, "fade", .4, lp("lp-fall", Ln(70, 40, 66, 52, SKY, 3) + Ln(110, 30, 106, 42, SKY, 3) + Ln(140, 46, 136, 58, SKY, 3))) + on(0, "up", .6, tag(90, 236, "waterproof", SKY, "#fff", 18));
    s += on(1, "pop", 0, R(230, 60, 140, 130, "#dff3ff", 8, ' stroke="#8a5a00" stroke-width="8"') + Ln(300, 60, 300, 190, "#8a5a00", 6) + Ln(230, 125, 370, 125, "#8a5a00", 6)) + on(1, "fade", .5, lp("lp-glow", P("M250 70 290 110M320 70 350 100", "none", "#fff", 6))) + on(1, "up", .6, tag(300, 236, "transparent", MINT, "#fff", 18));
    s += on(2, "spin", 0, E(500, 80, 26, 34, "#b8c2d3", ' stroke="#8d99ae" stroke-width="3"') + R(493, 110, 14, 90, "#b8c2d3", 7, ' stroke="#8d99ae" stroke-width="3"')) + on(2, "up", .6, tag(500, 236, "strong, hard", PLUM, "#fff", 18));
    s += on(3, "up", 0, T(300, 300, "Choose the material that suits the job!", 22, CORAL));
    return V(s, ["Every material has properties. A raincoat must keep the rain out, so it is waterproof.", "A window must let light through, so it is transparent.", "A spoon must not bend or break, so it is strong and hard.", "So always choose the material whose properties suit the job!"]); };
  S.magnets = function () { var s = on(0, "pop", 0, P("M90 70v80a60 60 0 0 0 120 0V70h-38v80a22 22 0 0 1-44 0V70z", CORAL) + R(90, 50, 38, 24, "#cfd8ea", 2) + R(172, 50, 38, 24, "#cfd8ea", 2) + T(109, 68, "N", 16) + T(191, 68, "S", 16));
    [[330, 90, -195, -40], [390, 120, -230, -70], [350, 160, -180, -110]].forEach(function (c, i) { s += on(0, "fade", .4, st({ 1: "translate(" + c[2] + "px," + c[3] + "px) rotate(20deg)" }, P("M" + c[0] + " " + c[1] + "h30a8 8 0 0 1 0 16h-26a6 6 0 0 1 0-12h20", "none", "#8d99ae", 4), ";transition-delay:" + i * .25 + "s")); });
    s += on(2, "drop", 0, C(470, 140, 26, "#d9843b") + C(470, 140, 20, "#e8a061") + T(470, 147, "Cu", 16, "#7a3f12")) + on(2, "up", .6, T(470, 196, "not attracted", 18, "#5a6479"));
    var mag = function (x, a, b) { return R(x, 0, 60, 36, CORAL, 6) + R(x + 60, 0, 60, 36, SKY, 6) + T(x + 30, 26, a, 20, "#fff") + T(x + 90, 26, b, 20, "#fff"); };
    s += on(3, "left", 0, '<g transform="translate(0 250)">' + mag(40, "N", "S") + st({ 3: "translate(-40px,0)" }, mag(240, "N", "S"), ";transition-delay:.8s") + T(200, 70, "attract", 18, MINT) + "</g>");
    s += on(3, "right", .3, '<g transform="translate(0 250)">' + mag(330, "S", "N") + st({ 3: "translate(30px,0)" }, '<g transform="translate(0 0)">' + R(460, 0, 60, 36, CORAL, 6) + T(490, 26, "N", 20, "#fff") + R(520, 0, 60, 36, SKY, 6) + T(550, 26, "S", 20, "#fff") + "</g>", ";transition-delay:1s") + T(460, 70, "repel", 18, CORAL) + "</g>");
    return V(s, ["This is a magnet. Let's see what it attracts.", "Steel paper clips jump to it! Iron, steel, nickel and cobalt are magnetic.", "This copper coin doesn't move. Not all metals are magnetic.", "Two magnets: unlike poles attract, and like poles repel!"]); };
  S.matter = function () { var s = "", box = function (x) { return R(x - 75, 70, 150, 160, "#f6f9ff", 14, ' stroke="#c5cfe2" stroke-width="3"'); }, i;
    var solid = ""; for (i = 0; i < 16; i++) solid += lp("lp-jig", C(70 + (i % 4) * 26, 120 + Math.floor(i / 4) * 26, 11, CORAL), (i * .07).toFixed(2));
    var liquid = ""; for (i = 0; i < 12; i++) liquid += lp("lp-bob", C(255 + (i % 4) * 30 + (Math.floor(i / 4) % 2) * 12, 160 + Math.floor(i / 4) * 24, 11, SKY), (i * .17).toFixed(2));
    var gas = ""; for (i = 0; i < 7; i++) gas += lp("lp-zoom", C(445 + (i * 37) % 90, 95 + (i * 53) % 120, 10, MINT), (i * .3).toFixed(2));
    s += on(0, "pop", 0, box(110) + solid + T(110, 262, "Solid", 22)) + on(1, "pop", 0, box(300) + liquid + T(300, 262, "Liquid", 22)) + on(2, "pop", 0, box(490) + gas + T(490, 262, "Gas", 22));
    s += on(3, "up", 0, tag(300, 312, "Air is matter too: it has mass and takes up space", SUN, INK, 18));
    return V(s, ["Matter is anything that has mass and takes up space. In a solid, particles are packed tightly. A solid keeps its shape.", "In a liquid, particles slide past each other. A liquid takes the shape of its container.", "In a gas, particles zoom everywhere! A gas fills the whole container and can be squashed.", "Air is a gas, and it's matter too. It has mass and it takes up space!"]); };
  S.heat = function () { var s = on(0, "pop", 0, R(80, 140, 120, 120, CORAL, 18) + P("M200 170q40 0 40 30t-40 30", "none", CORAL, 12) + E(140, 142, 60, 12, "#8b4513")) + on(0, "fade", .3, lp("lp-rise", P("M110 120q-10-15 0-30t0-30M150 120q-10-15 0-30t0-30", "none", "#9aa6b8", 4)));
    s += on(1, "left", 0, R(150, 80, 12, 110, "#b8c2d3", 6, ' transform="rotate(25 156 135)"' + fs({ 1: "#ff9b7a" }))) + on(1, "fade", .5, arrow(170, 160, 240, 110, "#e63946", 4) + T(285, 100, "heat flows", 20, "#e63946"));
    s += on(2, "pop", 0, R(450, 40, 30, 220, "#fff", 15, ' stroke="#9aa6b8" stroke-width="3"') + C(465, 262, 24, "#e63946") + st({ 2: "scaleY(2.6)" }, R(458, 180, 14, 70, "#e63946", 7), ";transform-box:fill-box;transform-origin:50% 100%;transition-duration:2s"));
    s += on(3, "drop", 0, R(280, 170, 110, 22, "#b07840", 10) + T(335, 218, "wood stays cool", 17, SKY)) + on(3, "up", .5, tag(300, 316, "Plastic and wood are poor conductors", SUN, INK, 18));
    return V(s, ["Heat always flows from something hotter to something colder.", "The hot cocoa passes heat into the metal spoon. Metal is a good conductor, so the spoon gets hot quickly.", "A thermometer measures temperature. When it gets hotter, the liquid rises.", "Plastic and wood are poor conductors of heat. That's why pot handles are made of them!"]); };
  S.light = function () { var o = ";transition-duration:1.4s", s = on(0, "fade", 0, R(560, 30, 20, 290, "#e9eef7", 4));
    s += st({ 3: "translate(130px,0)" }, on(0, "left", 0, R(20, 150, 70, 40, "#5a6479", 8) + P("M90 145l26-14v78l-26-14z", SUN) + lp("lp-glow", P("M120 150 560 120M120 170 560 170M120 190 560 220", "none", "#ffe27a", 5))), o);
    s += on(1, "drop", 0, C(330, 170, 38, PLUM) + C(318, 156, 9, "#fff", ' opacity=".5"')) + on(2, "fade", 0, st({ 3: "scale(1.5)" }, E(568, 170, 9, 58, "#1d2b53", ' opacity=".75"'), ";transform-box:fill-box;transform-origin:center" + o)) + on(2, "up", .4, T(470, 300, "shadow", 22));
    return V(s, ["Light travels in straight lines, from the torch to the wall.", "Put a ball in the way. The ball is opaque, so it blocks the light.", "A shadow forms on the wall, on the side away from the light.", "Move the torch closer to the ball, and the shadow gets bigger!"]); };
  S.digest = function () { var s = on(0, "fade", 0, C(170, 52, 36, "#ffd6b5") + R(100, 92, 140, 240, "#ffe9d6", 40) + C(158, 46, 4, INK) + C(182, 46, 4, INK));
    var org = [["mouth", P("M154 66q16 12 32 0", "none", "#c0392b", 5)], ["stomach", P("M170 92v60", "none", "#e07a5f", 10) + P("M168 150q40-10 44 20t-30 30q-24-4-14-24", "#ff9b7a", "#e07a5f", 3)], ["small intestine", P("M140 222q20-14 40 0t40 0M140 246q20-14 40 0t40 0M140 270q20-14 40 0t40 0", "none", "#f4a261", 9)], ["large intestine", P("M124 296V210h96v86", "none", "#d08c60", 12)]];
    org.forEach(function (o, i) { s += on(i, "pop", .2, o[1]) + on(i, "left", .4, R(300, 40 + i * 70, 280, 54, ["#ffd9cf", "#ffe3c4", "#fff1c9", "#f1e2d3"][i], 14) + C(326, 67 + i * 70, 14, [CORAL, "#e07a5f", "#f4a261", "#d08c60"][i]) + T(326, 73 + i * 70, i + 1, 16, "#fff") + T(352, 74 + i * 70, o[0], 22, INK, "", "start")); });
    return V(s, ["Digestion starts in the mouth. Teeth break food into small pieces, and saliva starts to digest it.", "The gullet moves food down to the stomach. The stomach churns and digests it more.", "In the small intestine, digestion is completed, and digested food passes into the blood.", "The large intestine takes in water. What's left leaves the body."]); };
  S.cycles = function () { var cx = 300, cy = 170, s = on(0, "fade", 0, T(cx, cy + 6, "Life cycle", 20, "#8a93a6")), P4 = [[cx, 62], [cx + 170, cy], [cx, 282], [cx - 170, cy]];
    var pics = [E(cx - 30, 70, 46, 18, "#7fcf74") + E(cx - 8, 62, 7, 9, "#fff6d6") + E(cx + 6, 64, 7, 9, "#fff6d6") + E(cx - 1, 72, 7, 9, "#fff6d6"),
      [0, 1, 2, 3, 4].map(function (k) { return C(cx + 130 + k * 18, cy + Math.sin(k) * 4, 12, "#6cc04a"); }).join("") + C(cx + 214, cy - 6, 13, "#5aa83a") + C(cx + 218, cy - 10, 3, INK),
      Ln(cx, 236, cx, 252, "#8a5a00", 3) + P("M" + cx + " 252q22 14 0 54q-22-40 0-54z", "#b07840"),
      lp("lp-pulse", E(cx - 192, cy - 16, 22, 28, "#ff8fb1") + E(cx - 148, cy - 16, 22, 28, "#ff8fb1") + E(cx - 188, cy + 18, 16, 18, PLUM) + E(cx - 152, cy + 18, 16, 18, PLUM)) + R(cx - 174, cy - 30, 8, 66, INK, 4)];
    var names = ["egg", "larva", "pupa", "adult"];
    P4.forEach(function (p, i) { s += on(i, "pop", 0, pics[i]) + on(i, "up", .3, T(p[0] + (i === 1 ? 40 : i === 3 ? -40 : 0), p[1] + (i === 0 ? 60 : i === 2 ? -64 : 56), names[i], 20, CORAL)); });
    [["M370 70q70 20 90 60", 0], ["M470 220q-30 60-110 70", 1], ["M230 290q-80-10-100-60", 2], ["M120 120q20-60 110-60", 3]].forEach(function (a) { s += draw(a[1], a[0], "#9aa6b8", 4, ".6"); });
    return V(s, ["A butterfly starts life as a tiny egg on a leaf.", "A larva, the caterpillar, hatches. It eats and eats, and grows!", "Next, it becomes a pupa. Inside, it changes. A pupa does not feed.", "Out comes an adult butterfly. It lays eggs, and the cycle starts again!"]); };
  S.cells = function () { var s = on(0, "pop", 0, R(40, 60, 230, 200, "#e8f6df", 30, ' stroke="#3f9c63" stroke-width="10"' + fs({ 2: "#e8f6df" }))) + on(0, "pop", .3, P("M360 90q80-50 170 0t10 150q-90 50-180 0t0-150z", "#ffe9e1", "#e07a5f", 4)) + on(0, "fade", .5, T(155, 300, "plant cell", 22) + T(450, 300, "animal cell", 22));
    s += on(1, "pop", 0, C(155, 160, 30, PLUM) + C(450, 165, 30, PLUM)) + on(1, "fade", .5, tag(155, 162, "nucleus", "#fff", INK, 14) + tag(450, 167, "nucleus", "#fff", INK, 14)) + on(1, "fade", .8, P("M54 74h202v172H54z", "none", "#e07a5f", 3, ' stroke-dasharray="6 6"'));
    [[80, 100], [230, 110], [90, 220], [220, 220], [130, 90]].forEach(function (c, i) { s += on(2, "pop", .2 + i * .15, E(c[0], c[1], 16, 10, "#3f9c63") + E(c[0], c[1], 10, 5, "#7fcf74")); });
    s += on(2, "up", .9, T(155, 46, "cell wall + chloroplasts", 17, "#3f9c63")) + on(3, "up", 0, tag(300, 326, "Root cells have no chloroplasts", SUN, INK, 18));
    return V(s, ["Every living thing is made of cells. Here are a plant cell and an animal cell.", "Both have a cell membrane, cytoplasm, and a nucleus, the control centre.", "Plant cells also have a cell wall, and chloroplasts that make food.", "But root cells have no chloroplasts, because they get no light."]); };
  S.systems = function () { var s = on(0, "pop", 0, R(164, 40, 12, 60, "#ffb59e", 6) + lp("lp-pulse", P("M164 100q-70 0-74 90 0 50 50 40 20-10 24-50zM176 100q70 0 74 90 0 50-50 40-20-10-24-50z", "#ff9eaa", "#e07a8a", 3))) + on(0, "up", .5, T(170, 300, "lungs", 22));
    s += on(1, "pop", 0, lp("lp-pulse", P("M450 120c-20-40-80-20-60 30 10 25 40 45 60 65 20-20 50-40 60-65 20-50-40-70-60-30z", "#e63946"))) + on(1, "up", .5, T(450, 300, "heart", 22));
    s += on(2, "fade", 0, P("M210 90q120-70 230 10", "none", "#e63946", 6, ' class="lp-flow"') + P("M440 250q-120 70-230-10", "none", SKY, 6, ' class="lp-flow"')) + on(2, "up", .5, T(320, 40, "oxygen to every cell", 18, "#e63946"));
    s += on(3, "pop", 0, star(320, 160, 30)) + on(3, "up", .3, T(320, 216, "teamwork!", 22, PLUM));
    return V(s, ["When we breathe in, our lungs take in oxygen and get rid of carbon dioxide.", "The heart is a pump. It pushes blood all around the body.", "Blood picks up oxygen in the lungs, and carries it, with digested food, to every cell.", "The body's systems work together as a team to keep us alive!"]); };
  S.elec = function () { var s = on(0, "fade", 0, P("M120 140V70h300v50M420 200v80H330M270 280H120v-80", "none", INK, 6) + R(100, 140, 40, 60, "#5a6479", 6) + R(110, 132, 20, 10, CORAL, 3) + T(120, 178, "+", 22, "#fff"));
    s += on(0, "pop", .3, C(420, 160, 34, "#e9eef7", ' stroke="' + INK + '" stroke-width="4"' + fs({ 2: SUN, 3: "#e9eef7" })) + P("M408 162q12-16 24 0", "none", INK, 3) + R(406, 190, 28, 18, "#9aa6b8", 4));
    s += on(0, "pop", .5, C(270, 280, 8, INK) + C(330, 280, 8, INK)) + st({ 1: "rotate(35deg)", 3: "rotate(0deg)" }, Ln(270, 280, 332, 280, CORAL, 7, ' transform="rotate(-35 270 280)"'), ";transform-box:view-box;transform-origin:270px 280px");
    s += on(2, "fade", 0, off(3, P("M120 140V70h300v50M420 200v80H120v-80", "none", SUN, 5, ' class="lp-flow"') + lp("lp-glow", C(420, 160, 56, "#ffe27a", ' opacity=".5"'))));
    s += on(1, "up", .5, off(3, T(300, 324, "closed circuit", 22, MINT))) + on(3, "up", .5, T(300, 324, "open circuit: no light", 22, CORAL));
    return V(s, ["Here's a circuit: a battery, wires, a switch and a bulb.", "Close the switch to make a complete path. That's a closed circuit.", "Electricity flows all the way round, and the bulb lights up!", "Open the switch, and the path is broken. No flow, no light."]); };
  S.water = function () { var s = on(0, "fade", 0, P("M0 270q50-16 100 0t100 0 100 0 100 0 100 0 100 0V340H0z", "#4aa8ff") + P("M0 290q50-12 100 0t100 0 100 0 100 0 100 0 100 0V340H0z", "#2f8fe6")) + on(0, "pop", .3, sun(80, 70, 34));
    for (var i = 0; i < 4; i++) s += on(1, "fade", i * .2, lp("lp-rise", P("M" + (170 + i * 50) + " 250q-10-14 0-28t0-28", "none", "#9ad0ff", 4), i * .5));
    s += on(1, "up", .6, T(230, 150, "evaporation", 20, SKY)) + on(2, "pop", 0, cloud(450, 80, 1.2)) + on(2, "up", .4, T(450, 140, "condensation", 20, "#5a6479"));
    for (var j = 0; j < 6; j++) s += on(3, "fade", j * .1, lp("lp-fall", Ln(410 + j * 16, 150, 406 + j * 16, 164, SKY, 3), j * .17));
    s += on(3, "up", .5, T(470, 236, "rain", 22, SKY));
    return V(s, ["The Sun heats the water in the sea.", "The water evaporates into water vapour, an invisible gas, and rises.", "High up, the vapour cools and condenses into tiny droplets. They form clouds.", "The droplets join together and fall as rain, back to the sea. Round and round it goes!"]); };
  S.energy = function () { var s = "", xs = [70, 220, 370, 520];
    s += on(0, "pop", 0, sun(70, 150, 36)) + on(1, "pop", 0, R(214, 150, 12, 60, "#3f9c63", 6) + E(196, 150, 26, 14, "#7fcf74", ' transform="rotate(-25 196 150)"') + E(244, 135, 26, 14, "#7fcf74", ' transform="rotate(25 244 135)"') + P("M190 210h60l-8 30h-44z", "#c97b4b"));
    s += on(2, "pop", 0, P("M330 150h80q0 50-40 50t-40-50z", "#ffffff", "#9aa6b8", 3) + E(370, 148, 40, 12, "#fff6d6") + C(358, 140, 7, "#fff") + C(380, 138, 7, "#fff"));
    s += on(3, "pop", 0, lp("lp-bob", C(520, 110, 18, "#ffd6b5") + Ln(520, 128, 516, 175, INK, 6) + Ln(518, 140, 545, 150, INK, 5) + Ln(518, 140, 495, 130, INK, 5) + Ln(516, 175, 540, 205, INK, 5) + Ln(516, 175, 494, 200, INK, 5)));
    [["light", 0], ["chemical", 1], ["kinetic", 2]].forEach(function (a) { var x1 = xs[a[1]] + 48, x2 = xs[a[1] + 1] - 48; s += on(a[1] + 1, "left", .3, arrow(x1, 150, x2, 150, CORAL) + T((x1 + x2) / 2, 132, a[0], 16, CORAL)); });
    s += on(3, "up", .6, tag(300, 290, "Energy changes form. It is never lost!", SUN, INK, 20));
    return V(s, ["Energy can't be made or destroyed. It only changes form. It all starts with light energy from the Sun.", "Plants change light energy into chemical potential energy, stored in food.", "We eat the food, and take in that chemical potential energy.", "When we run, it changes into kinetic energy, plus some heat and sound!"]); };
  S.forces = function () { var s = on(0, "fade", 0, R(20, 250, 560, 20, "#c97b4b", 6));
    s += st({ 1: "translate(160px,0)" }, on(0, "pop", 0, R(140, 160, 100, 90, "#f2a541", 10, ' stroke="#b97a12" stroke-width="4"') + Ln(140, 205, 240, 205, "#b97a12", 3)), ";transition-duration:1.6s");
    s += on(1, "left", 0, off(2, arrow(40, 205, 125, 205, CORAL, 7) + T(80, 186, "push", 20, CORAL))) + on(2, "right", 0, arrow(420, 262, 330, 262, PLUM, 6) + T(380, 296, "friction", 20, PLUM));
    s += on(3, "pop", 0, st({ 3: "translate(0,150px)" }, C(520, 70, 22, SKY), ";transition-duration:1.2s;transition-delay:.4s;transition-timing-function:cubic-bezier(.5,0,1,1)")) + on(3, "fade", .2, arrow(560, 60, 560, 160, MINT, 5) + T(560, 186, "gravity", 18, MINT));
    return V(s, ["A force is a push or a pull.", "Push the box, and it moves!", "Friction between the box and the floor works against the motion, in the opposite direction.", "Gravity pulls things down towards the Earth. That's why the ball falls."]); };
  S.food = function () { var s = "", xs = [80, 230, 380, 520];
    s += on(0, "pop", 0, P("M50 200q10-50 15 0M70 200q0-60 10 0M88 200q8-46 18 0M100 200q12-40 14 0", "#5cc46a")) + on(0, "up", .4, T(80, 236, "grass", 18) + T(80, 258, "producer", 15, MINT));
    s += on(1, "pop", 0, E(230, 180, 36, 12, "#7fcf74") + C(266, 176, 9, "#6cc04a") + Ln(210, 186, 196, 206, "#4aae57", 3) + Ln(236, 186, 252, 208, "#4aae57", 3) + P("M214 172l40-22", "none", "#4aae57", 4)) + on(1, "up", .4, T(230, 236, "grasshopper", 18));
    s += on(2, "pop", 0, frog(380, 180, 1.1)) + on(2, "up", .4, T(380, 236, "frog", 18)) + on(3, "pop", 0, P("M470 200q20-30 40 0t40 0", "none", "#6a994e", 14) + C(556, 196, 9, "#6a994e")) + on(3, "up", .4, T(520, 236, "snake", 18));
    [0, 1, 2].forEach(function (i) { s += on(i + 1, "left", .2, arrow(xs[i] + 40, 150, xs[i + 1] - 40, 150, CORAL, 4)); });
    s += on(3, "up", .8, tag(300, 300, "arrow = is eaten by", SUN, INK, 20));
    return V(s, ["Every food chain starts with a plant, the producer. It makes its own food using light.", "The grass is eaten by a grasshopper.", "The grasshopper is eaten by a frog.", "And the frog is eaten by a snake. The arrows show which way the energy flows."]); };
  S.adapt = function () { var s = on(0, "pop", 0, lp("lp-bob", E(150, 190, 90, 56, "#f4f6fb", ' stroke="#cfd8ea" stroke-width="3"') + C(70, 150, 36, "#f4f6fb", ' stroke="#cfd8ea" stroke-width="3"') + C(52, 118, 10, "#f4f6fb") + C(84, 116, 10, "#f4f6fb") + C(56, 150, 4, INK) + C(42, 160, 6, INK) + R(90, 230, 24, 30, "#f4f6fb", 8) + R(190, 230, 24, 30, "#f4f6fb", 8)));
    for (var i = 0; i < 5; i++) s += on(0, "fade", i * .1, lp("lp-fall", C(30 + i * 60, 40, 4, "#bcd3ff"), i * .2));
    s += on(1, "left", 0, tag(150, 110, "thick fur", SKY, "#fff", 16) + tag(160, 296, "layer of fat", PLUM, "#fff", 16));
    s += on(2, "pop", 0, P("M380 190q20-70 70-40 30-40 60 0l16 10q30-30 30 20l-10 30H390z", "#d9a066") + R(395, 222, 14, 76, "#c48a52", 6) + R(470, 222, 14, 76, "#c48a52", 6) + R(420, 222, 14, 76, "#b47a42", 6) + R(492, 222, 14, 76, "#b47a42", 6) + P("M500 170q20-60 40-50", "none", "#d9a066", 18) + C(548, 118, 14, "#d9a066") + C(552, 114, 3, INK)) + on(2, "fade", .3, sun(560, 40, 18)) + on(2, "left", .5, tag(450, 110, "hump stores fat", "#d9a066", "#fff", 16));
    s += on(3, "up", 0, T(300, 330, "feature → how it helps it survive", 20, CORAL));
    return V(s, ["An adaptation is a feature or behaviour that helps a living thing survive where it lives.", "A polar bear has thick fur and a layer of fat. They trap heat, so it keeps warm in the snow.", "A camel stores fat in its hump, so it can go a long time without food in the desert.", "When you answer, always link the feature to how it helps the animal survive!"]); };

  /* ================= ENGLISH ================= */
  var N = {};
  N.past = function () { var s = on(0, "pop", 0, tag(300, 40, "Yesterday...", "#d3c8ff", INK, 20));
    s += on(0, "left", .4, tile(220, 120, "walk", "#fff", 120)) + on(1, "right", 0, st({ 1: "translate(-40px,0)" }, tile(380, 120, "ed", SUN, 80), ";transition-delay:.8s")) + on(1, "pop", 1.6, T(500, 128, "walked!", 26, MINT));
    s += on(2, "left", 0, tile(150, 210, "go", "#fff", 90) + arrow(205, 210, 265, 210, CORAL)) + on(2, "spin", .6, tile(330, 210, "went", "#b9e8d8", 110)) + on(2, "pop", 1.2, star(410, 180, 16));
    s += on(3, "up", 0, T(300, 290, "bring → brought      send → sent", 24, PLUM));
    return V(s, ["Yesterday is a clue! It tells us to use the past tense.", "Most verbs just add e d. Walk becomes walked.", "But some verbs are irregular. They change completely! Go becomes went.", "Bring becomes brought, and send becomes sent. Learn these by heart!"]); };
  N.plural = function () { var s = on(0, "left", 0, tile(150, 50, "cat", "#fff", 90)) + on(0, "right", .5, tile(220, 50, "s", SUN, 50)) + on(0, "fade", 1, T(330, 58, "cats", 26, MINT));
    s += on(1, "left", 0, tile(150, 130, "box", "#fff", 90)) + on(1, "right", .5, tile(235, 130, "es", SUN, 64)) + on(1, "fade", 1, T(350, 138, "boxes", 26, MINT));
    s += on(2, "left", 0, tile(140, 210, "bab", "#fff", 90) + off(2, tile(210, 210, "y", "#ffd9cf", 50), .8)) + on(2, "right", .9, tile(225, 210, "ies", SUN, 76)) + on(2, "fade", 1.5, T(350, 218, "babies", 26, MINT));
    s += on(3, "left", 0, tile(150, 290, "tooth", "#fff", 110) + arrow(215, 290, 270, 290, CORAL)) + on(3, "spin", .5, tile(340, 290, "teeth", "#b9e8d8", 110)) + on(3, "pop", 1, star(420, 260, 16));
    return V(s, ["Most nouns add s to mean more than one. One cat, two cats.", "Words ending in s, x, c h or s h add e s. Box becomes boxes.", "A consonant before y? Change the y to i e s. Baby becomes babies.", "Some plurals are special: one tooth, two teeth!"]); };
  N.compare = function () { var s = "", h = [90, 160, 230], x = [140, 300, 460], w = ["tall", "taller", "tallest"];
    h.forEach(function (hh, i) { s += on(i, "grow", 0, R(x[i] - 10, 270 - hh, 20, hh, "#8a5a00", 6) + C(x[i], 270 - hh, 34 + i * 6, ["#7fcf74", "#5cc46a", "#3f9c63"][i])) + on(i, "up", .5, T(x[i], 300, w[i], 26, [MINT, CORAL, PLUM][i])); });
    s += on(3, "up", 0, tag(300, 36, "good → better → best", SUN, INK, 22));
    return V(s, ["This tree is tall.", "This one is taller. Use e r to compare two things.", "And this one is the tallest! Use e s t to compare three or more.", "Long words use more and most, like more beautiful. And some are special: good, better, best!"]); };
  N.sva = function () { var s = on(0, "left", 0, tile(170, 60, "The boy", "#fff", 150)) + on(0, "right", .3, st({ 0: "translate(-60px,0)" }, tile(380, 60, "is", MINT, 70), ";transition-delay:.6s"));
    s += on(1, "left", 0, tile(170, 140, "The boys", "#fff", 160)) + on(1, "right", .3, st({ 1: "translate(-50px,0)" }, tile(390, 140, "are", MINT, 80), ";transition-delay:.6s"));
    s += on(2, "left", 0, tile(170, 220, "The boys", "#fff", 160) + tile(330, 220, "is", "#ffd9cf", 70)) + on(2, "pop", .6, P("M400 200l30 30M430 200l-30 30", "none", CORAL, 6));
    s += on(3, "up", 0, '<text class="tt" x="300" y="306" font-size="24" text-anchor="middle" fill="' + INK + '">The <tspan fill="' + CORAL + '">box</tspan> of pencils <tspan fill="' + MINT + '">is</tspan> on the desk.</text>');
    return V(s, ["The verb must match its subject. The boy is happy. One boy, so we use is.", "The boys are happy. More than one boy, so we use are.", "The boys is? Those don't match!", "Find the real subject. The box of pencils is on the desk. It's one box, so we use is."]); };
  N.spell = function () { var L = "environment".split(""), grp = [0, 0, 1, 1, 2, 2, 2, 3, 3, 3, 3], sh = [-36, -12, 12, 36], c = [CORAL, SUN, MINT, "#d3c8ff"], s = "";
    L.forEach(function (ch, i) { var x = 47 + i * 47; s += on(0, "drop", i * .08, st({ 1: "translate(" + sh[grp[i]] + "px,0)", 3: "translate(0,0)" }, R(x - 21, 120, 42, 56, "#fff", 10, ' stroke="' + INK + '" stroke-width="3"' + fs({ 1: c[grp[i]], 3: "#fff" })) + T(x, 158, ch, 28))); });
    ["en", "vi", "ron", "ment"].forEach(function (p, i) { s += on(2, "pop", i * .45, T([70, 166, 282, 452][i], 230, p, 30, ["#c0533a", "#a87a00", "#1f8f6f", "#5a3fd1"][i])); });
    s += on(3, "pop", .6, star(300, 60, 22)) + on(3, "up", .8, T(300, 290, "environment", 32, PLUM));
    return V(s, ["Long words can be tricky. Let's spell environment.", "Break it into parts.", "En, vi, ron, ment. Say each part slowly as you write it.", "Put the parts back together: environment! Watch out for silent letters too."]); };
  N.syn = function () { var Lw = ["brave", "happy", "big"], Rw = ["large", "courageous", "glad"], m = [1, 2, 0], s = "";
    Lw.forEach(function (w, i) { s += on(0, "left", i * .2, tile(130, 70 + i * 90, w, "#fff", 140)); }); Rw.forEach(function (w, i) { s += on(0, "right", i * .2, tile(460, 70 + i * 90, w, "#fff", 170)); });
    Lw.forEach(function (w, i) { s += draw(i + 1, "M200 " + (70 + i * 90) + "C300 " + (70 + i * 90) + " 280 " + (70 + m[i] * 90) + " 375 " + (70 + m[i] * 90), [CORAL, MINT, PLUM][i], 6) + on(i + 1, "pop", 1, star(300, 70 + (i + m[i]) * 45, 12)); });
    return V(s, ["Synonyms are words with almost the same meaning. Let's match them!", "Brave and courageous.", "Happy and glad.", "Big and large. Always try the word in the sentence to check it fits!"]); };
  N.conj = function () { var strip = function (x, y, t, c) { var w = t.length * 12 + 30; return R(x, y - 24, w, 48, c || "#fff", 12, ' stroke="#c5cfe2" stroke-width="3"') + T(x + w / 2, y + 8, t, 22); };
    var s = on(0, "left", 0, strip(10, 70, "I took an umbrella")) + on(0, "right", 0, strip(370, 70, "it was raining."));
    s += on(1, "drop", 0, strip(254, 70, "because", SUN)) + on(1, "up", .7, T(300, 124, "because tells us why", 18, "#5a6479"));
    s += on(2, "left", 0, strip(10, 190, "She was tired,")) + on(2, "right", 0, strip(330, 190, "she kept going.")) + on(2, "drop", .6, strip(214, 190, "but", "#b9e8d8"));
    s += on(3, "up", 0, tag(300, 296, "Never use although and but together", "#ffd9cf", INK, 20));
    return V(s, ["Joining words link two ideas into one sentence.", "I took an umbrella because it was raining. Because tells us why.", "She was tired, but she kept going. But shows a contrast.", "Although works like but. So never use although and but in the same sentence!"]); };

  return {
    "p3-add": M.column, "p3-mul": M.groups, "p3-div": M.share, "p3-frac": M.pizza, "p3-money": M.money, "p3-time": M.clock, "p3-meas": M.measure, "p3-area": M.area,
    "p4-fm": M.factors, "p4-mul": M.areamul, "p4-fset": M.set, "p4-mixed": M.mixed, "p4-dec": M.tenths, "p4-round": M.round, "p4-ap": M.area, "p4-ang": M.angle,
    "p5-ops": M.ops, "p5-frac": M.fracmul, "p5-dec": M.pv, "p5-pct": M.pct, "p5-ratio": M.ratio, "p5-rate": M.unitary, "p5-tri": M.tri, "p5-vol": M.cubes, "p5-avg": M.average,
    "p6-alg": M.balance, "p6-pct": M.pctchange, "p6-circ": M.circle, "p6-speed": M.speed, "p6-frac": M.remainder,
    "sci-animals": S.animals, "sci-materials": S.materials, "sci-magnets": S.magnets, "sci-matter": S.matter, "sci-heat": S.heat, "sci-light": S.light, "sci-digest": S.digest, "sci-cycles": S.cycles,
    "sci-cells": S.cells, "sci-systems": S.systems, "sci-elec": S.elec, "sci-water": S.water, "sci-energy": S.energy, "sci-forces": S.forces, "sci-food": S.food, "sci-adapt": S.adapt,
    "en-past": N.past, "en-plural": N.plural, "en-compare": N.compare, "en-sva": N.sva, "en-spell": N.spell, "en-syn": N.syn, "en-conj": N.conj
  };
})();
