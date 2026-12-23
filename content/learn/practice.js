/* Tutu Practice: adaptive practice for P3 to P6 (Maths generators + question bank for Science and English).
   Progress is kept in localStorage under "tt-practice". No account, nothing sent except anonymous GA events. */
(function () {
  "use strict";
  var R = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var P = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };
  var gcd = function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a; };
  var lcm = function (a, b) { return a / gcd(a, b) * b; };
  var F = function (n, d) { return '<span class="fr"><span>' + n + '</span><span>' + d + '</span></span>'; };
  var MX = function (n, d) { var w = Math.floor(n / d), r = n % d; return w ? (r ? w + F(r, d) : String(w)) : F(r, d); };
  var fmt = function (x, dp) { return dp == null ? String(+x.toFixed(6)) : x.toFixed(dp); };
  var money = function (x) { return "$" + x.toFixed(2); };
  var NAMES = ["Ali", "Mei", "Ravi", "Siti", "Jun", "Hana", "Ken", "Priya", "Wei Ming", "Aisha"];
  var num = function (v, unit, dp) { return { type: "num", v: v, unit: unit || "", dp: dp }; };
  var frac = function (n, d, form) { var g = gcd(n, d); return { type: "frac", n: n / g, d: d / g, form: form || "" }; };
  var txt = function (vals) { return { type: "text", v: vals }; };

  /* ---------------- Maths generators: g(level 1..3) -> {t, a, w} ---------------- */
  var G = {
    /* P3 */
    "p3-add": { name: "Addition and subtraction", g: function (L) {
      if (L === 3) { var a = R(1200, 4800), b = R(300, a - 200), n = P(NAMES); return { t: n + " had " + a + " stickers. " + n + " gave away " + b + " stickers and then bought 250 more. How many stickers does " + n + " have now?", a: num(a - b + 250), w: a + " − " + b + " = " + (a - b) + "; " + (a - b) + " + 250 = " + (a - b + 250) }; }
      var x = L === 1 ? R(120, 899) : R(1200, 8999), y = L === 1 ? R(100, 899) : R(1000, 8999);
      if (Math.random() < .5 || x + y > 9999) { var hi = Math.max(x, y), lo = Math.min(x, y); return { t: "Find the value of " + hi + " − " + lo + ".", a: num(hi - lo), w: hi + " − " + lo + " = " + (hi - lo) }; }
      return { t: "Find the value of " + x + " + " + y + ".", a: num(x + y), w: x + " + " + y + " = " + (x + y) }; } },
    "p3-mul": { name: "Multiplication", g: function (L) {
      var b = R(6, 9), a = L === 1 ? R(2, 10) : L === 2 ? R(12, 99) : R(102, 999);
      if (L === 3 && Math.random() < .5) { var n = P(NAMES); return { t: n + " packs " + a + " boxes. Each box has " + b + " pencils. How many pencils are there altogether?", a: num(a * b), w: a + " × " + b + " = " + (a * b) }; }
      return { t: "Find the value of " + a + " × " + b + ".", a: num(a * b), w: a + " × " + b + " = " + (a * b) }; } },
    "p3-div": { name: "Division", g: function (L) {
      var b = R(3, 9);
      if (L === 1) { var q = R(2, 10); return { t: "Find the value of " + q * b + " ÷ " + b + ".", a: num(q), w: b + " × " + q + " = " + q * b }; }
      if (L === 2) { var q2 = R(12, 120); return { t: "Find the value of " + q2 * b + " ÷ " + b + ".", a: num(q2), w: q2 * b + " ÷ " + b + " = " + q2 }; }
      var q3 = R(20, 150), r = R(1, b - 1), n = q3 * b + r; return { t: n + " sweets are packed equally into bags of " + b + ". How many sweets are left over?", a: num(r), w: n + " ÷ " + b + " = " + q3 + " remainder " + r }; } },
    "p3-frac": { name: "Fractions", g: function (L) {
      var d = P([3, 4, 5, 6, 8, 10]), n = R(1, d - 1), k = R(2, 4);
      if (L === 1) return { t: "Fill in the missing number: " + F(n, d) + " = " + F("?", d * k), a: num(n * k), w: "Multiply the numerator and denominator by " + k + ": " + F(n * k, d * k) };
      if (L === 2) { var a = R(1, d - 2), b = R(1, d - 1 - a); return { t: "Find the value of " + F(a, d) + " + " + F(b, d) + ". Give your answer in its simplest form.", a: frac(a + b, d), w: F(a, d) + " + " + F(b, d) + " = " + F(a + b, d) }; }
      var d1 = P([2, 3, 4, 5]), m = P([2, 3]), d2 = d1 * m, a1 = R(1, d1 - 1), b1 = R(1, d2 - a1 * m - 1);
      return { t: "Find the value of " + F(a1, d1) + " + " + F(b1, d2) + ". Give your answer in its simplest form.", a: frac(a1 * m + b1, d2), w: F(a1, d1) + " = " + F(a1 * m, d2) + "; " + F(a1 * m, d2) + " + " + F(b1, d2) + " = " + F(a1 * m + b1, d2) }; } },
    "p3-money": { name: "Money", g: function (L) {
      var a = R(105, L === 1 ? 999 : 4999) / 100, b = R(55, L === 1 ? 499 : 1999) / 100;
      if (L === 3) { var pay = [10, 20, 50, 100].filter(function (x) { return x > a + b; })[0]; return { t: "A book costs " + money(a) + " and a pen costs " + money(b) + ". Sam pays with a $" + pay + " note. How much change does he get?", a: num(+(pay - a - b).toFixed(2), "$", 2), w: money(a) + " + " + money(b) + " = " + money(a + b) + "; $" + pay + " − " + money(a + b) + " = " + money(pay - a - b) }; }
      if (Math.random() < .5) return { t: "Find the value of " + money(a) + " + " + money(b) + ".", a: num(+(a + b).toFixed(2), "$", 2), w: money(a) + " + " + money(b) + " = " + money(a + b) };
      var hi = Math.max(a, b), lo = Math.min(a, b); return { t: "Find the value of " + money(hi) + " − " + money(lo) + ".", a: num(+(hi - lo).toFixed(2), "$", 2), w: money(hi) + " − " + money(lo) + " = " + money(hi - lo) }; } },
    "p3-time": { name: "Time", g: function (L) {
      if (L === 1) { var h = R(1, 5), m = P([5, 10, 15, 20, 30, 45]); return { t: "Express " + h + " h " + m + " min in minutes.", a: num(h * 60 + m, "min"), w: h + " × 60 + " + m + " = " + (h * 60 + m) + " min" }; }
      var sh = R(8, 14), sm = P([0, 10, 15, 20, 30, 40, 45]), dur = L === 2 ? P([25, 35, 40, 50, 55]) : R(1, 2) * 60 + P([10, 25, 35, 50]);
      var tot = sh * 60 + sm + dur, eh = Math.floor(tot / 60), em = tot % 60, f = function (h, m) { var hh = h % 12 || 12; return hh + "." + (m < 10 ? "0" : "") + m + (h < 12 ? " a.m." : " p.m."); };
      return { t: "A lesson starts at " + f(sh, sm) + " and ends at " + f(eh, em) + " on the same day. How many minutes long is it?", a: num(dur, "min"), w: "From " + f(sh, sm) + " to " + f(eh, em) + " is " + (dur >= 60 ? Math.floor(dur / 60) + " h " + dur % 60 + " min = " : "") + dur + " min" }; } },
    "p3-meas": { name: "Length, mass and volume", g: function (L) {
      var k = P([["m", "cm", 100, "length"], ["kg", "g", 1000, "mass"], ["ℓ", "ml", 1000, "volume"], ["km", "m", 1000, "length"]]), a = R(1, 9), b = k[2] === 100 ? R(1, 99) : R(5, 995);
      if (L < 3) return { t: "Express " + a + " " + k[0] + " " + b + " " + k[1] + " in " + k[1] + ".", a: num(a * k[2] + b, k[1]), w: a + " × " + k[2] + " + " + b + " = " + (a * k[2] + b) + " " + k[1] };
      var t = a * k[2] + b, c = R(1, t - 1); return { t: "Find the value of " + a + " " + k[0] + " " + b + " " + k[1] + " − " + c + " " + k[1] + ". Give your answer in " + k[1] + ".", a: num(t - c, k[1]), w: a + " " + k[0] + " " + b + " " + k[1] + " = " + t + " " + k[1] + "; " + t + " − " + c + " = " + (t - c) + " " + k[1] }; } },
    "p3-area": { name: "Area and perimeter", g: function (L) {
      var l = R(4, 15), b = R(2, l);
      if (L === 1) return { t: "A rectangle is " + l + " cm long and " + b + " cm wide. Find its perimeter.", a: num(2 * (l + b), "cm"), w: l + " + " + b + " + " + l + " + " + b + " = " + 2 * (l + b) + " cm" };
      if (L === 2) return { t: "A rectangle is " + l + " cm long and " + b + " cm wide. Find its area.", a: num(l * b, "cm²"), w: l + " × " + b + " = " + l * b + " cm²" };
      return { t: "A rectangle has a perimeter of " + 2 * (l + b) + " cm. Its length is " + l + " cm. Find its area.", a: num(l * b, "cm²"), w: "Length + breadth = " + (l + b) + " cm, so breadth = " + b + " cm; " + l + " × " + b + " = " + l * b + " cm²" }; } },
    /* P4 */
    "p4-fm": { name: "Factors and multiples", g: function (L) {
      if (L === 1) { var n = P([12, 18, 20, 24, 28, 30, 36]), fs = []; for (var i = 1; i <= n; i++) if (n % i === 0) fs.push(i); return { t: "How many factors does " + n + " have?", a: num(fs.length), w: "Factors of " + n + ": " + fs.join(", ") }; }
      var a = P([4, 6, 8, 9, 10, 12]), b = P([3, 4, 6, 8, 15]); if (a === b) b = a + 2;
      if (L === 2) return { t: "Find the smallest common multiple of " + a + " and " + b + ".", a: num(lcm(a, b)), w: "Multiples of " + Math.max(a, b) + ": the first one that is also a multiple of " + Math.min(a, b) + " is " + lcm(a, b) };
      var x = P([12, 16, 18, 24, 30, 36]), y = P([8, 20, 27, 42, 45, 48]); return { t: "Find the greatest common factor of " + x + " and " + y + ".", a: num(gcd(x, y)), w: "The biggest number that divides both " + x + " and " + y + " exactly is " + gcd(x, y) }; } },
    "p4-mul": { name: "Multiplication and division", g: function (L) {
      if (L === 1) { var a = R(1001, 9999), b = R(3, 9); return { t: "Find the value of " + a + " × " + b + ".", a: num(a * b), w: a + " × " + b + " = " + a * b }; }
      if (L === 2) { var q = R(101, 999), d = R(3, 9); return { t: "Find the value of " + q * d + " ÷ " + d + ".", a: num(q), w: q * d + " ÷ " + d + " = " + q }; }
      var c = R(120, 650), e = R(12, 48); return { t: "Find the value of " + c + " × " + e + ".", a: num(c * e), w: c + " × " + e + " = " + c * e }; } },
    "p4-fset": { name: "Fraction of a set", g: function (L) {
      var d = P([3, 4, 5, 6, 8]), n = P([1, d - 1]), k = R(3, L === 1 ? 9 : 25), N = d * k;
      if (L < 3) return { t: "Find " + F(n, d) + " of " + N + ".", a: num(n * k), w: N + " ÷ " + d + " × " + n + " = " + n * k };
      var who = P(NAMES); return { t: "There are " + N + " pupils in a hall. " + F(n, d) + " of them are girls. How many boys are there?", a: num(N - n * k), w: "Girls: " + N + " ÷ " + d + " × " + n + " = " + n * k + "; boys: " + N + " − " + n * k + " = " + (N - n * k) }; } },
    "p4-mixed": { name: "Mixed numbers and improper fractions", g: function (L) {
      var d = P([3, 4, 5, 6, 7, 8]), w = R(1, 5), r = R(1, d - 1); if (gcd(r, d) > 1) r = 1;
      if (L !== 2) return { t: "Express " + F(w * d + r, d) + " as a mixed number.", a: frac(w * d + r, d, "mixed"), w: (w * d + r) + " ÷ " + d + " = " + w + " remainder " + r + ", so " + MX(w * d + r, d) };
      return { t: "Express " + w + F(r, d) + " as an improper fraction.", a: frac(w * d + r, d, "improper"), w: w + " × " + d + " + " + r + " = " + (w * d + r) + ", so " + F(w * d + r, d) }; } },
    "p4-dec": { name: "Decimals", g: function (L) {
      if (L === 1) { var a = R(11, 99) / 10, b = R(5, 99) / 100; return { t: "Find the value of " + fmt(a) + " + " + fmt(b) + ".", a: num(+(a + b).toFixed(2)), w: fmt(a) + " + " + fmt(b) + " = " + fmt(+(a + b).toFixed(2)) }; }
      if (L === 2) { var c = R(12, 99) / 10, k = R(3, 9); return { t: "Find the value of " + fmt(c) + " × " + k + ".", a: num(+(c * k).toFixed(2)), w: Math.round(c * 10) + " × " + k + " = " + Math.round(c * 10) * k + ", so the answer is " + fmt(+(c * k).toFixed(2)) }; }
      var q = R(11, 99) / 10, d = R(3, 9); return { t: "Find the value of " + fmt(+(q * d).toFixed(2)) + " ÷ " + d + ".", a: num(q), w: fmt(+(q * d).toFixed(2)) + " ÷ " + d + " = " + fmt(q) }; } },
    "p4-round": { name: "Rounding", g: function (L) {
      if (L < 3) { var n = R(10000, 99999), p = P(L === 1 ? [10, 100] : [100, 1000]); return { t: "Round " + n + " to the nearest " + p + ".", a: num(Math.round(n / p) * p), w: "Look at the digit to the right of the " + (p === 10 ? "tens" : p === 100 ? "hundreds" : "thousands") + " place: " + Math.round(n / p) * p }; }
      var x = R(1001, 9999) / 1000; return { t: "Round " + x.toFixed(3) + " to 1 decimal place.", a: num(Math.round(x * 10) / 10, "", 1), w: "Look at the hundredths digit: " + (Math.round(x * 10) / 10).toFixed(1) }; } },
    "p4-ap": { name: "Area and perimeter", g: function (L) {
      if (L === 1) { var s = R(3, 12); return { t: "A square has a perimeter of " + 4 * s + " cm. Find its area.", a: num(s * s, "cm²"), w: "Side = " + 4 * s + " ÷ 4 = " + s + " cm; " + s + " × " + s + " = " + s * s + " cm²" }; }
      var L1 = R(10, 20), B1 = R(6, 12), c = R(2, L1 - 4), e = R(2, B1 - 3);
      if (L === 2) return { t: "A rectangular garden is " + L1 + " m by " + B1 + " m. A square pond of side " + Math.min(c, e) + " m is in the garden. Find the area of the garden not covered by the pond.", a: num(L1 * B1 - Math.min(c, e) * Math.min(c, e), "m²"), w: L1 + " × " + B1 + " − " + Math.min(c, e) + " × " + Math.min(c, e) + " = " + (L1 * B1 - Math.min(c, e) * Math.min(c, e)) + " m²" };
      return { t: "An L-shaped figure is made by cutting a " + c + " cm by " + e + " cm rectangle from one corner of a " + L1 + " cm by " + B1 + " cm rectangle. Find the area of the figure.", a: num(L1 * B1 - c * e, "cm²"), w: L1 + " × " + B1 + " − " + c + " × " + e + " = " + (L1 * B1 - c * e) + " cm²" }; } },
    "p4-ang": { name: "Angles and turns", g: function (L) {
      var t = P([[1, 4, 90], [1, 2, 180], [3, 4, 270]]);
      if (L === 1) return { t: "How many degrees are there in a " + F(t[0], t[1]) + "-turn?", a: num(t[2], "°"), w: "A complete turn is 360°; " + F(t[0], t[1]) + " × 360° = " + t[2] + "°" };
      var a = R(25, 150); if (L === 2) return { t: "Two angles make a right angle. One angle is " + Math.min(a, 85) + "°. Find the other angle.", a: num(90 - Math.min(a, 85), "°"), w: "90° − " + Math.min(a, 85) + "° = " + (90 - Math.min(a, 85)) + "°" };
      return { t: "Two angles make a straight line. One angle is " + a + "°. Find the other angle.", a: num(180 - a, "°"), w: "180° − " + a + "° = " + (180 - a) + "°" }; } },
    /* P5 */
    "p5-ops": { name: "Order of operations", g: function (L) {
      var a = R(10, 60), b = R(2, 9), c = R(2, 9), d = b * R(2, 6);
      if (L === 1) return { t: "Find the value of " + a + " + " + b + " × " + c + ".", a: num(a + b * c), w: b + " × " + c + " = " + b * c + "; " + a + " + " + b * c + " = " + (a + b * c) };
      if (L === 2) return { t: "Find the value of " + (a + 50) + " − " + d + " ÷ " + b + " × " + c + ".", a: num(a + 50 - d / b * c), w: d + " ÷ " + b + " × " + c + " = " + d / b * c + "; " + (a + 50) + " − " + d / b * c + " = " + (a + 50 - d / b * c) };
      var mm = R(5, 15), tot = b * mm, a2 = R(Math.ceil(tot / 3), tot - 1), d2 = tot - a2, c2 = R(1, mm - 1);
      return { t: "Find the value of (" + a2 + " + " + d2 + ") ÷ " + b + " − " + c2 + ".", a: num(mm - c2), w: "Brackets first: " + a2 + " + " + d2 + " = " + tot + "; " + tot + " ÷ " + b + " = " + mm + "; " + mm + " − " + c2 + " = " + (mm - c2) }; } },
    "p5-frac": { name: "Fractions: multiply and divide", g: function (L) {
      var a = R(1, 5), b = R(a + 1, 9), c = R(1, 5), d = R(c + 1, 9);
      if (L === 1) { var N = b * R(2, 8); return { t: "Find the value of " + F(a, b) + " × " + N + ".", a: frac(a * N, b), w: N + " ÷ " + b + " × " + a + " = " + a * N / b }; }
      if (L === 2) return { t: "Find the value of " + F(a, b) + " × " + F(c, d) + ". Give your answer in its simplest form.", a: frac(a * c, b * d), w: F(a + " × " + c, b + " × " + d) + " = " + F(a * c, b * d) };
      var k = R(2, 6); return { t: "Find the value of " + F(a, b) + " ÷ " + k + ". Give your answer in its simplest form.", a: frac(a, b * k), w: F(a, b) + " × " + F(1, k) + " = " + F(a, b * k) }; } },
    "p5-dec": { name: "Decimals", g: function (L) {
      var x = R(101, 9999) / 100, p = P([10, 100, 1000]);
      if (L === 1) return { t: "Find the value of " + fmt(x) + " × " + p + ".", a: num(+(x * p).toFixed(2)), w: "Move the decimal point " + (String(p).length - 1) + " places to the right: " + fmt(+(x * p).toFixed(2)) };
      if (L === 2) return { t: "Find the value of " + fmt(x) + " ÷ " + p + ".", a: num(+(x / p).toFixed(6)), w: "Move the decimal point " + (String(p).length - 1) + " places to the left: " + fmt(+(x / p).toFixed(6)) };
      var y = R(12, 99) / 10, k = R(12, 35); return { t: "A pen costs $" + y.toFixed(2) + ". How much do " + k + " pens cost?", a: num(+(y * k).toFixed(2), "$", 2), w: money(y) + " × " + k + " = " + money(y * k) }; } },
    "p5-pct": { name: "Percentage", g: function (L) {
      var p = P([5, 10, 15, 20, 25, 30, 40, 60, 75]), N = P([20, 40, 60, 80, 120, 160, 200, 240, 300, 400]);
      if (L === 1) return { t: "Find " + p + "% of " + N + ".", a: num(p * N / 100), w: p + "/100 × " + N + " = " + p * N / 100 };
      if (L === 2) return { t: "A bag costs $" + N + ". It is sold at a " + p + "% discount. What is the sale price?", a: num(N - p * N / 100, "$", 2), w: "Discount = " + p + "% of $" + N + " = $" + p * N / 100 + "; $" + N + " − $" + p * N / 100 + " = $" + (N - p * N / 100) };
      var pr = R(20, 400) * 5; return { t: "A phone costs $" + pr + " before GST. GST of 9% is added. What is the price after GST?", a: num(+(pr * 1.09).toFixed(2), "$", 2), w: "$" + pr + " × 1.09 = " + money(pr * 1.09) }; } },
    "p5-ratio": { name: "Ratio", g: function (L) {
      var a = R(1, 7), b = R(1, 9); if (gcd(a, b) > 1 || a === b) { a = 2; b = 5; } var k = R(2, 9);
      if (L === 1) return { t: "Express " + a * k + " : " + b * k + " in its simplest form.", a: txt([a + ":" + b]), w: "Divide both by " + k + ": " + a + " : " + b };
      if (L === 2) { var T = (a + b) * R(3, 20); return { t: "$" + T + " is shared between Ali and Ben in the ratio " + a + " : " + b + ". How much does Ben get?", a: num(T / (a + b) * b, "$", 2), w: (a + b) + " units = $" + T + "; 1 unit = $" + T / (a + b) + "; Ben gets " + b + " × $" + T / (a + b) + " = $" + T / (a + b) * b }; }
      var u = R(4, 15); return { t: "The ratio of red beads to blue beads is " + a + " : " + b + ". There are " + a * u + " red beads. How many beads are there altogether?", a: num((a + b) * u), w: a + " units = " + a * u + ", 1 unit = " + u + "; " + (a + b) + " units = " + (a + b) * u }; } },
    "p5-rate": { name: "Rate", g: function (L) {
      var r = R(6, 48), t = R(3, 9), t2 = R(2, 12);
      if (L === 1) return { t: "A machine prints " + r * t + " pages in " + t + " minutes. How many pages does it print in 1 minute?", a: num(r), w: r * t + " ÷ " + t + " = " + r };
      if (L === 2) return { t: "A machine prints " + r * t + " pages in " + t + " minutes. At this rate, how many pages can it print in " + t2 + " minutes?", a: num(r * t2), w: "1 minute: " + r + " pages; " + t2 + " minutes: " + r + " × " + t2 + " = " + r * t2 };
      var q = R(8, 15), V = q * R(10, 30); return { t: "Water flows from a tap at " + q + " ℓ per minute. How many minutes does it take to fill a tank of " + V + " ℓ?", a: num(V / q, "min"), w: V + " ÷ " + q + " = " + V / q + " min" }; } },
    "p5-tri": { name: "Area of triangle", g: function (L) {
      var b = R(4, 20), h = R(3, 16); if ((b * h) % 2) b++;
      if (L < 3) return { t: "A triangle has a base of " + b + " cm and a height of " + h + " cm. Find its area.", a: num(b * h / 2, "cm²"), w: "½ × " + b + " × " + h + " = " + b * h / 2 + " cm²" };
      return { t: "A triangle has an area of " + b * h / 2 + " cm² and a base of " + b + " cm. Find its height.", a: num(h, "cm"), w: b * h / 2 + " × 2 ÷ " + b + " = " + h + " cm" }; } },
    "p5-vol": { name: "Volume", g: function (L) {
      var l = R(3, 20), w = R(2, 12), h = R(2, 10);
      if (L === 1) { var s = R(2, 12); return { t: "A cube has edges of " + s + " cm. Find its volume.", a: num(s * s * s, "cm³"), w: s + " × " + s + " × " + s + " = " + s * s * s + " cm³" }; }
      if (L === 2) return { t: "A cuboid measures " + l + " cm by " + w + " cm by " + h + " cm. Find its volume.", a: num(l * w * h, "cm³"), w: l + " × " + w + " × " + h + " = " + l * w * h + " cm³" };
      var L2 = 10 * R(3, 8), W2 = 10 * R(2, 5), H2 = 10 * R(2, 6); return { t: "A tank measures " + L2 + " cm by " + W2 + " cm by " + H2 + " cm. It is full of water. How many litres of water does it hold?", a: num(L2 * W2 * H2 / 1000, "ℓ"), w: L2 + " × " + W2 + " × " + H2 + " = " + L2 * W2 * H2 + " cm³ = " + L2 * W2 * H2 / 1000 + " ℓ (1000 cm³ = 1 ℓ)" }; } },
    "p5-avg": { name: "Average", g: function (L) {
      var n = R(3, 5), xs = []; for (var i = 0; i < n; i++) xs.push(R(10, 90)); var s = xs.reduce(function (a, b) { return a + b; }, 0); var rem = s % n; xs[0] += rem ? n - rem : 0; s = xs.reduce(function (a, b) { return a + b; }, 0);
      if (L < 3) return { t: "Find the average of " + xs.join(", ") + ".", a: num(s / n), w: "(" + xs.join(" + ") + ") ÷ " + n + " = " + s + " ÷ " + n + " = " + s / n };
      var av = R(20, 60), m = R(3, 5), known = [], tot = av * m; for (var j = 0; j < m - 1; j++) known.push(R(10, av));
      return { t: "The average of " + m + " numbers is " + av + ". " + (m - 1) + " of the numbers are " + known.join(", ") + ". Find the missing number.", a: num(tot - known.reduce(function (a, b) { return a + b; }, 0)), w: "Total = " + m + " × " + av + " = " + tot + "; " + tot + " − (" + known.join(" + ") + ") = " + (tot - known.reduce(function (a, b) { return a + b; }, 0)) }; } },
    /* P6 */
    "p6-alg": { name: "Algebra", g: function (L) {
      var a = R(2, 9), b = R(1, 20), x = R(2, 12);
      if (L === 1) return { t: "Find the value of " + a + "<i>x</i> + " + b + " when <i>x</i> = " + x + ".", a: num(a * x + b), w: a + " × " + x + " + " + b + " = " + (a * x + b) };
      if (L === 2) { var p = R(2, 9), q = R(2, 9), r = R(1, p + q - 2); return { t: "Simplify " + p + "<i>y</i> + " + q + "<i>y</i> − " + r + "<i>y</i>. (Type your answer like 7y)", a: txt([(p + q - r) + "y"]), w: p + " + " + q + " − " + r + " = " + (p + q - r) + ", so " + (p + q - r) + "<i>y</i>" }; }
      return { t: "Solve " + a + "<i>n</i> + " + b + " = " + (a * x + b) + ". Find <i>n</i>.", a: num(x), w: a + "<i>n</i> = " + (a * x + b) + " − " + b + " = " + a * x + "; <i>n</i> = " + a * x + " ÷ " + a + " = " + x }; } },
    "p6-pct": { name: "Percentage change", g: function (L) {
      var old = P([40, 60, 80, 120, 160, 200, 240, 400]), p = P([10, 20, 25, 30, 40, 50]);
      if (L === 1) return { t: "A price increased from $" + old + " to $" + old * (100 + p) / 100 + ". Find the percentage increase.", a: num(p, "%"), w: "Increase = $" + old * p / 100 + "; $" + old * p / 100 + " ÷ $" + old + " × 100% = " + p + "%" };
      if (L === 2) return { t: "A shop had " + old + " customers last week. This week, the number fell by " + p + "%. How many customers came this week?", a: num(old * (100 - p) / 100), w: p + "% of " + old + " = " + old * p / 100 + "; " + old + " − " + old * p / 100 + " = " + old * (100 - p) / 100 };
      var sale = old * (100 - p) / 100; return { t: "After a " + p + "% discount, a jacket costs $" + sale + ". What was the price before the discount?", a: num(old, "$", 2), w: (100 - p) + "% = $" + sale + "; 1% = $" + sale / (100 - p) + "; 100% = $" + old }; } },
    "p6-circ": { name: "Circles (take π = 3.14)", g: function (L) {
      var r = R(2, 20);
      if (L === 1) return { t: "A circle has a radius of " + r + " cm. Find its circumference. Take π = 3.14.", a: num(+(2 * 3.14 * r).toFixed(2), "cm"), w: "2 × 3.14 × " + r + " = " + +(2 * 3.14 * r).toFixed(2) + " cm" };
      if (L === 2) return { t: "A circle has a radius of " + r + " cm. Find its area. Take π = 3.14.", a: num(+(3.14 * r * r).toFixed(2), "cm²"), w: "3.14 × " + r + " × " + r + " = " + +(3.14 * r * r).toFixed(2) + " cm²" };
      var d = 2 * r; return { t: "A semicircle has a diameter of " + d + " cm. Find its perimeter. Take π = 3.14.", a: num(+(3.14 * d / 2 + d).toFixed(2), "cm"), w: "Curved part = ½ × 3.14 × " + d + " = " + +(3.14 * d / 2).toFixed(2) + " cm; + diameter " + d + " cm = " + +(3.14 * d / 2 + d).toFixed(2) + " cm" }; } },
    "p6-speed": { name: "Speed", g: function (L) {
      var s = P([40, 45, 50, 60, 72, 80, 90]), t = P([2, 3, 4, 5]);
      if (L === 1) return { t: "A car travels at " + s + " km/h for " + t + " hours. How far does it travel?", a: num(s * t, "km"), w: s + " × " + t + " = " + s * t + " km" };
      if (L === 2) return { t: "A bus travels " + s * t + " km in " + t + " hours. Find its average speed.", a: num(s, "km/h"), w: s * t + " ÷ " + t + " = " + s + " km/h" };
      var m = P([15, 30, 45]), v = P([12, 16, 20, 24]); return { t: "A cyclist travels at " + v + " km/h for " + m + " minutes. How far does she travel? Give your answer in km.", a: num(v * m / 60, "km"), w: m + " min = " + m + "/60 h; " + v + " × " + m + "/60 = " + v * m / 60 + " km" }; } },
    "p6-frac": { name: "Fractions: remainder problems", g: function (L) {
      var d = P([3, 4, 5]), n = R(1, d - 1), e = P([2, 3, 4]), f = R(1, e - 1), k = R(2, 8), left = (d - n) * (e - f) * k, N = d * e * k;
      if (L < 3) { var M2 = d * R(4, 20); return { t: P(["Mei", "Siti", "Hana", "Priya", "Aisha"]) + " had " + M2 + " stamps. She gave away " + F(n, d) + " of them. How many stamps did she have left?", a: num(M2 - M2 / d * n), w: M2 + " ÷ " + d + " × " + n + " = " + M2 / d * n + "; " + M2 + " − " + M2 / d * n + " = " + (M2 - M2 / d * n) }; }
      return { t: "Siti spent " + F(n, d) + " of her money on a bag and " + F(f, e) + " of the remainder on a book. She had $" + left + " left. How much money did she have at first?", a: num(N, "$", 2), w: "Left after the bag: " + F(d - n, d) + ". Left after the book: " + F(e - f, e) + " × " + F(d - n, d) + " = " + F((e - f) * (d - n), e * d) + " of her money = $" + left + "; total = $" + N }; } },
  };
  var MATHS = { p3: ["p3-add", "p3-mul", "p3-div", "p3-frac", "p3-money", "p3-time", "p3-meas", "p3-area"], p4: ["p4-fm", "p4-mul", "p4-fset", "p4-mixed", "p4-dec", "p4-round", "p4-ap", "p4-ang"],
    p5: ["p5-ops", "p5-frac", "p5-dec", "p5-pct", "p5-ratio", "p5-rate", "p5-tri", "p5-vol", "p5-avg"], p6: ["p6-alg", "p6-pct", "p6-circ", "p6-speed", "p6-frac", "p5-ratio", "p5-pct", "p5-vol"] };

  /* ---------------- answer checking ---------------- */
  function parseNum(s) { s = String(s).replace(/[$,\s]|cm²|cm³|m²|cm|km\/h|km|kg|ml|min|ℓ|°|%|g\b|m\b|l\b/gi, ""); if (!/^-?\d*\.?\d+$/.test(s)) return null; return parseFloat(s); }
  function parseFrac(s) { s = String(s).trim().replace(/\s+/g, " "); var m;
    if ((m = s.match(/^(\d+) (\d+)\/(\d+)$/))) return { n: +m[1] * +m[3] + +m[2], d: +m[3], mixed: true };
    if ((m = s.match(/^(\d+)\/(\d+)$/))) return { n: +m[1], d: +m[2], mixed: false };
    if ((m = s.match(/^\d+$/))) return { n: +s, d: 1, mixed: false }; return null; }
  function check(a, input) {
    if (a.type === "num") { var v = parseNum(input); if (v == null) return { ok: false, msg: "Type a number." }; return { ok: Math.abs(v - a.v) < 1e-6 }; }
    if (a.type === "frac") { var f = parseFrac(input); if (!f || !f.d) return { ok: false, msg: "Type a fraction like 3/4 or a mixed number like 1 2/3." };
      var same = f.n * a.d === a.n * f.d; if (!same) return { ok: false };
      if (gcd(f.n, f.d) !== 1 && !(f.mixed && gcd(f.n % f.d, f.d) === 1)) return { ok: false, msg: "Right value, but give it in its simplest form." };
      if (a.form === "mixed" && !f.mixed && f.n > f.d) return { ok: false, msg: "Right value, but the question asks for a mixed number (like 2 1/3)." };
      if (a.form === "improper" && f.mixed) return { ok: false, msg: "Right value, but the question asks for an improper fraction (like 7/3)." };
      return { ok: true }; }
    var norm = function (s) { return String(s).toLowerCase().replace(/\s+/g, "").replace(/[.]$/, ""); };
    return { ok: a.v.some(function (x) { return norm(x) === norm(input); }) };
  }
  function showAns(a) { if (a.type === "num") return (a.unit === "$" ? "$" + (a.dp ? a.v.toFixed(a.dp) : a.v) : fmt(a.v, a.dp) + (a.unit ? (/^[°%]$/.test(a.unit) ? "" : " ") + a.unit : "")); if (a.type === "frac") return a.form === "improper" || a.n < a.d ? F(a.n, a.d) : MX(a.n, a.d); return a.v[0]; }

  /* ---------------- progress ---------------- */
  var KEY = "tt-practice";
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  function rec(sub, topic, ok, lvl) { var d = load(); d[sub] = d[sub] || {}; var t = d[sub][topic] = d[sub][topic] || { r: 0, n: 0, lvl: 1 }; t.n++; if (ok) t.r++; if (lvl) t.lvl = lvl; t.last = Date.now(); save(d); }
  function track(ev, p) { try { if (window.gtag) window.gtag("event", ev, p || {}); } catch (e) {} }

  window.TTP_TEST = { G: G, MATHS: MATHS, check: check, showAns: showAns };
  /* ---------------- UI ---------------- */
  var root = document.getElementById("ttp"); if (!root) return;
  if (root.dataset.mode === "report") return report(root);
  var LV = root.dataset.level, SUB = root.dataset.subject, KEYSUB = LV + "-" + SUB;
  var BANK = window.TTP_BANK || [];
  var topics = [];
  if (SUB === "maths") { MATHS[LV].forEach(function (k) { topics.push({ id: k, name: G[k].name, gen: true }); }); if (BANK.length) topics.push({ id: "paper", name: "Exam-style MCQ", items: BANK }); }
  else { var by = {}; BANK.forEach(function (q) { var t = q.topic.split(":")[0].trim(); (by[t] = by[t] || []).push(q); }); Object.keys(by).forEach(function (t) { topics.push({ id: t, name: t, items: by[t] }); }); }
  topics.unshift({ id: "mixed", name: "Mixed: all topics", mixed: true });
  var S = null;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function home() {
    var d = (load()[KEYSUB]) || {};
    root.innerHTML = '<div class="ttp-pick"><h2>Choose a topic</h2><div class="ttp-topics">' + topics.map(function (t, i) {
      var s = d[t.id], pct = s && s.n ? Math.round(100 * s.r / s.n) : null;
      return '<button class="ttp-topic" data-i="' + i + '"><b>' + esc(t.name) + '</b><small>' + (t.mixed ? "10 questions from every topic" : pct == null ? (t.gen ? "Unlimited questions" : (t.items.length + " questions")) : pct + "% correct · " + s.n + " done" + (t.gen ? " · level " + s.lvl : "")) + "</small></button>";
    }).join("") + '</div><p class="ttp-note">Progress is saved on this device. <a href="' + root.dataset.report + '">See the parent progress report →</a></p></div>';
    root.querySelectorAll(".ttp-topic").forEach(function (b) { b.onclick = function () { start(topics[+b.dataset.i]); }; });
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function start(t) {
    var qs = [];
    if (t.mixed) { var pool = topics.filter(function (x) { return !x.mixed; }); for (var i = 0; i < 10; i++) { var tp = pool[i % pool.length]; qs.push({ tp: tp, item: tp.items ? P(tp.items) : null }); } qs = shuffle(qs); }
    else if (t.gen) { for (var j = 0; j < 10; j++) qs.push({ tp: t }); }
    else shuffle(t.items).slice(0, 10).forEach(function (it) { qs.push({ tp: t, item: it }); });
    var d = (load()[KEYSUB]) || {};
    S = { t: t, qs: qs, i: 0, right: 0, lv: {}, streak: {} };
    topics.forEach(function (x) { if (x.gen) S.lv[x.id] = (d[x.id] && d[x.id].lvl) || 1; });
    track("ttp_start", { level: LV, subject: SUB, topic: t.id }); ask();
  }
  function ask() {
    if (S.i >= S.qs.length) return done();
    var q = S.qs[S.i], tp = q.tp, html, body = "";
    if (tp.gen) { var L = S.lv[tp.id]; q.g = G[tp.id].g(L); q.L = L; html = q.g.t; body = '<input class="ttp-in" inputmode="text" autocomplete="off" placeholder="Your answer"><p class="ttp-hint">' + (q.g.a.type === "frac" ? "Type fractions like 3/4 and mixed numbers like 1 2/3." : q.g.a.type === "num" && q.g.a.unit ? "Units are optional." : "") + "</p>"; }
    else { var it = q.item; html = it.k === "fix" ? it.t + '<div class="ttp-ctx">' + it.ctx + "</div>" : it.k === "syn" ? 'Rewrite as one sentence, starting with the given words:<div class="ttp-ctx">' + it.t + '</div><div class="ttp-ctx"><b>' + it.start + "</b> …" + (it.end ? " <b>" + it.end + "</b>" : "") + "</div>" : it.t;
      if (it.fig) html += '<div class="ttp-fig">' + it.fig + "</div>";
      body = it.k === "mcq" ? '<div class="ttp-opts">' + it.o.map(function (o, k) { return '<button class="ttp-opt" data-k="' + k + '"><span>' + (k + 1) + "</span>" + o + "</button>"; }).join("") + "</div>" : it.k === "syn" ? '<textarea class="ttp-in" rows="2" placeholder="Write your sentence"></textarea>' : '<input class="ttp-in" autocomplete="off" placeholder="Correct word">'; }
    root.innerHTML = '<div class="ttp-card"><div class="ttp-top"><span>' + esc(S.t.name) + "</span><span>Question " + (S.i + 1) + " of " + S.qs.length + (tp.gen ? " · level " + q.L : "") + '</span></div><div class="ttp-bar"><i style="width:' + (100 * S.i / S.qs.length) + '%"></i></div><div class="ttp-q">' + html + "</div>" + body + '<div class="ttp-fb" hidden></div><div class="ttp-act"><button class="ttp-go">' + (q.item && q.item.k === "syn" ? "Show model answer" : "Check") + '</button> <button class="ttp-skip">Back to topics</button></div></div>';
    var go = root.querySelector(".ttp-go"), inp = root.querySelector(".ttp-in");
    root.querySelector(".ttp-skip").onclick = home;
    if (q.item && q.item.k === "mcq") { root.querySelectorAll(".ttp-opt").forEach(function (b) { b.onclick = function () { root.querySelectorAll(".ttp-opt").forEach(function (x) { x.classList.remove("sel"); }); b.classList.add("sel"); q.pick = +b.dataset.k; }; }); }
    if (inp) { inp.focus(); inp.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); go.click(); } }); }
    go.onclick = function () { mark(q, inp); };
  }
  function mark(q, inp) {
    var fb = root.querySelector(".ttp-fb"), go = root.querySelector(".ttp-go"), ok, msg = "", sol = "";
    if (q.tp.gen) { if (!inp.value.trim()) return; var c = check(q.g.a, inp.value); ok = c.ok; msg = c.msg || ""; sol = "<b>Answer: " + showAns(q.g.a) + "</b><br>" + q.g.w;
      var id = q.tp.id, st = S.streak[id] = S.streak[id] || { r: 0, w: 0 }; if (ok) { st.r++; st.w = 0; if (st.r >= 3 && S.lv[id] < 3) { S.lv[id]++; st.r = 0; } } else { st.w++; st.r = 0; if (st.w >= 2 && S.lv[id] > 1) { S.lv[id]--; st.w = 0; } }
      rec(KEYSUB, id, ok, S.lv[id]); if (S.t.mixed) rec(KEYSUB, "mixed", ok); }
    else { var it = q.item;
      if (it.k === "mcq") { if (q.pick == null) return; ok = q.pick === it.a; root.querySelectorAll(".ttp-opt").forEach(function (b, k) { b.disabled = true; if (k === it.a) b.classList.add("ok"); else if (k === q.pick) b.classList.add("bad"); }); sol = "<b>Answer: (" + (it.a + 1) + ")</b> " + (it.w || ""); }
      else if (it.k === "fix") { if (!inp.value.trim()) return; ok = it.ans.some(function (x) { return x.toLowerCase() === inp.value.trim().toLowerCase(); }); sol = "<b>Answer: " + esc(it.ans.join(" / ")) + "</b><br>" + (it.w || ""); }
      else { fb.hidden = false; fb.className = "ttp-fb"; fb.innerHTML = "<b>Model answer:</b> " + it.model + '<p>Compare with your sentence. Did you get it right?</p><button class="ttp-self" data-ok="1">Yes</button> <button class="ttp-self" data-ok="0">Not yet</button>'; go.remove();
        fb.querySelectorAll(".ttp-self").forEach(function (b) { b.onclick = function () { var y = b.dataset.ok === "1"; if (y) S.right++; rec(KEYSUB, q.tp.id, y); if (S.t.mixed) rec(KEYSUB, "mixed", y); S.i++; ask(); }; }); return; }
      rec(KEYSUB, q.tp.id, ok); if (S.t.mixed) rec(KEYSUB, "mixed", ok); }
    if (ok) S.right++;
    fb.hidden = false; fb.className = "ttp-fb " + (ok ? "ok" : "bad"); fb.innerHTML = (ok ? "✓ Correct!" : "✗ Not quite. " + msg) + '<div class="ttp-sol">' + sol + "</div>";
    if (inp) inp.disabled = true;
    go.textContent = S.i + 1 >= S.qs.length ? "See my score" : "Next question"; go.onclick = function () { S.i++; ask(); }; go.focus();
  }
  function done() {
    var n = S.qs.length, r = S.right, stars = r >= n * .9 ? 3 : r >= n * .7 ? 2 : r >= n * .4 ? 1 : 0;
    track("ttp_done", { level: LV, subject: SUB, topic: S.t.id, score: r });
    root.innerHTML = '<div class="ttp-card ttp-end"><div class="ttp-stars">' + "★★★".slice(0, stars) + '<span>' + "★★★".slice(stars) + "</span></div><h2>" + r + " / " + n + "</h2><p>" + (stars === 3 ? "Excellent work!" : stars === 2 ? "Good job! Try again to get 3 stars." : "Keep practising. Read the worked solutions, then try again.") + '</p><div class="ttp-act"><button class="ttp-again">Practise again</button> <button class="ttp-back">Choose another topic</button></div><p class="ttp-note"><a href="' + root.dataset.report + '">Parent progress report →</a> · Need 1-to-1 help? <a href="' + root.dataset.tutor + '">Get free tutor profiles in 24 hours</a></p></div>';
    root.querySelector(".ttp-again").onclick = function () { start(S.t); }; root.querySelector(".ttp-back").onclick = home;
  }
  home();

  function report(el) {
    var d = load(), LVN = { p3: "Primary 3", p4: "Primary 4", p5: "Primary 5", p6: "Primary 6 (PSLE)" }, SUBN = { maths: "Maths", science: "Science", english: "English" };
    var keys = Object.keys(d).filter(function (k) { return /^p[3-6]-/.test(k); }).sort();
    if (!keys.length) { el.innerHTML = '<div class="ttp-card"><h2>No practice yet on this device</h2><p>Once your child completes a few questions, this page shows their strong and weak topics.</p><p><a class="ttp-link" href="' + el.dataset.hub + '">Start practising →</a></p></div>'; return; }
    var name = function (k, t) { return t === "mixed" ? "Mixed practice" : t === "paper" ? "Exam-style MCQ" : (G[t] ? G[t].name : t); };
    el.innerHTML = keys.map(function (k) { var p = k.split("-"), rows = Object.keys(d[k]).filter(function (t) { return t !== "mixed"; }).map(function (t) { var s = d[k][t], pct = Math.round(100 * s.r / s.n); return { t: name(k, t), pct: pct, n: s.n, lvl: G[t] ? s.lvl : null }; }).sort(function (a, b) { return a.pct - b.pct; });
      var tot = rows.reduce(function (a, b) { return a + b.n; }, 0), right = Object.keys(d[k]).filter(function (t) { return t !== "mixed"; }).reduce(function (a, t) { return a + d[k][t].r; }, 0);
      var weak = rows.filter(function (r) { return r.pct < 60 && r.n >= 3; }).map(function (r) { return r.t; });
      return '<div class="ttp-card"><h2>' + LVN[p[0]] + " " + SUBN[p[1]] + '</h2><p class="ttp-sum">' + tot + " questions · " + (tot ? Math.round(100 * right / tot) : 0) + "% correct" + (weak.length ? " · <b>Needs work:</b> " + esc(weak.join(", ")) : "") + '</p><table class="ttp-rep"><tr><th>Topic</th><th>Correct</th><th>Done</th><th></th></tr>' + rows.map(function (r) { return "<tr><td>" + esc(r.t) + (r.lvl ? " <small>(level " + r.lvl + ")</small>" : "") + '</td><td><span class="ttp-pbar"><i style="width:' + r.pct + "%;background:" + (r.pct >= 80 ? "#16a34a" : r.pct >= 60 ? "#f59e0b" : "#dc2626") + '"></i></span> ' + r.pct + "%</td><td>" + r.n + "</td><td>" + (r.n < 3 ? "Try more" : r.pct >= 80 ? "Strong" : r.pct >= 60 ? "Getting there" : "Needs work") + "</td></tr>"; }).join("") + "</table></div>"; }).join("") +
      '<p class="ttp-note"><button class="ttp-print" onclick="window.print()">Print this report</button> <button class="ttp-clear">Clear progress on this device</button></p>';
    var c = el.querySelector(".ttp-clear"); if (c) c.onclick = function () { if (window.confirm("Clear all practice progress on this device?")) { try { localStorage.removeItem(KEY); } catch (e) {} report(el); } };
  }
})();
