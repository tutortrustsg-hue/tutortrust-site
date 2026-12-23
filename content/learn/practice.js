/* Online Practice: adaptive practice for P3 to P6 (Maths generators + question bank for Science and English).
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


  /* ---------------- English grammar drills (generated) ---------------- */
  var VERBS = [["go", "went", "to the library after school"], ["eat", "ate", "all the noodles"], ["see", "saw", "a rainbow over the field"], ["take", "took", "the bus to school"], ["write", "wrote", "a letter to Grandma"], ["buy", "bought", "a new pencil case"], ["bring", "brought", "an umbrella"], ["catch", "caught", "the ball with one hand"], ["teach", "taught", "us a new song"], ["think", "thought", "about the question carefully"], ["swim", "swam", "ten laps in the pool"], ["run", "ran", "to the canteen"], ["sing", "sang", "at the school concert"], ["drink", "drank", "a glass of milk"], ["fly", "flew", "a kite at the beach"], ["throw", "threw", "the rubbish into the bin"], ["choose", "chose", "a storybook"], ["speak", "spoke", "to the principal"], ["break", "broke", "a plate by accident"], ["wake", "woke", "up early"], ["feel", "felt", "tired after the walk"], ["keep", "kept", "the secret"], ["sleep", "slept", "for ten hours"], ["leave", "left", "the house at seven"], ["lose", "lost", "the house key"], ["find", "found", "a coin under the sofa"], ["sell", "sold", "cookies at the fair"], ["tell", "told", "us a funny story"], ["build", "built", "a sandcastle"], ["send", "sent", "a message to a friend"], ["spend", "spent", "ten dollars at the bookshop"], ["ride", "rode", "a bicycle around the park"], ["forget", "forgot", "to bring the homework"], ["begin", "began", "the test at nine"], ["wear", "wore", "a red cap"], ["fall", "fell", "off the swing"], ["feed", "fed", "the fish"], ["meet", "met", "an old friend"], ["hide", "hid", "behind the door"], ["draw", "drew", "a picture of a tiger"]];
  var PLURALS = [["child", "children"], ["mouse", "mice"], ["tooth", "teeth"], ["foot", "feet"], ["woman", "women"], ["leaf", "leaves"], ["knife", "knives"], ["wolf", "wolves"], ["half", "halves"], ["shelf", "shelves"], ["potato", "potatoes"], ["tomato", "tomatoes"], ["hero", "heroes"], ["baby", "babies"], ["city", "cities"], ["lady", "ladies"], ["box", "boxes"], ["bus", "buses"], ["church", "churches"], ["dish", "dishes"], ["sheep", "sheep"], ["deer", "deer"], ["goose", "geese"], ["story", "stories"], ["toy", "toys"], ["monkey", "monkeys"], ["piano", "pianos"], ["photo", "photos"], ["roof", "roofs"], ["cliff", "cliffs"], ["butterfly", "butterflies"], ["key", "keys"], ["watch", "watches"], ["fox", "foxes"], ["glass", "glasses"]];
  var ADJ = [["tall", "taller", "tallest", "tree"], ["big", "bigger", "biggest", "box"], ["happy", "happier", "happiest", "puppy"], ["good", "better", "best", "drawing"], ["bad", "worse", "worst", "storm"], ["heavy", "heavier", "heaviest", "bag"], ["easy", "easier", "easiest", "question"], ["hot", "hotter", "hottest", "drink"], ["thin", "thinner", "thinnest", "book"], ["careful", "more careful", "most careful", "driver"], ["beautiful", "more beautiful", "most beautiful", "painting"], ["interesting", "more interesting", "most interesting", "story"], ["quiet", "quieter", "quietest", "room"], ["busy", "busier", "busiest", "road"], ["fast", "faster", "fastest", "car"], ["expensive", "more expensive", "most expensive", "watch"], ["funny", "funnier", "funniest", "joke"], ["noisy", "noisier", "noisiest", "classroom"]];
  var SVA = [["Each of the pupils ___ a library card.", ["has", "have"], 0, "“Each” is singular, so use “has”."], ["The box of apples ___ very heavy.", ["is", "are"], 0, "The subject is “the box” (one box), so use “is”."], ["My brother and I ___ in the same school.", ["is", "are"], 1, "Two people joined by “and” take a plural verb: “are”."], ["Everyone in the class ___ excited about the trip.", ["is", "are"], 0, "“Everyone” is singular: “is”."], ["The children ___ playing in the field now.", ["is", "are"], 1, "“Children” is plural: “are”."], ["Neither of the girls ___ the answer.", ["knows", "know"], 0, "“Neither of” takes a singular verb: “knows”."], ["The teacher, together with her pupils, ___ planting trees.", ["is", "are"], 0, "The subject is “the teacher”; “together with her pupils” does not change it."], ["There ___ many books on the shelf.", ["is", "are"], 1, "“Many books” is plural: “are”."], ["Bread and butter ___ my favourite breakfast.", ["is", "are"], 0, "“Bread and butter” is one dish, so it takes “is”."], ["The news ___ very surprising.", ["was", "were"], 0, "“News” is uncountable and takes a singular verb."], ["A pair of scissors ___ on the table.", ["is", "are"], 0, "The subject is “a pair”: singular."], ["My shoes ___ too tight.", ["is", "are"], 1, "“Shoes” is plural: “are”."], ["One of my friends ___ a pet rabbit.", ["has", "have"], 0, "The subject is “one”: singular."], ["Both Tom and Ali ___ good at football.", ["is", "are"], 1, "“Both … and” makes a plural subject."], ["Either Mei or her sisters ___ going to help.", ["is", "are"], 1, "With “either … or”, the verb agrees with the nearer subject, “sisters”."], ["The number of cars on the road ___ increasing.", ["is", "are"], 0, "“The number of” is singular."], ["A number of pupils ___ absent today.", ["is", "are"], 1, "“A number of” means “many” and is plural."], ["Mathematics ___ my favourite subject.", ["is", "are"], 0, "Subjects ending in -s, like mathematics, are singular."]];
  var NM = ["Ali", "Mei", "Ravi", "Siti", "Jun", "Hana", "Ken", "Priya"];
  var EG = {
    "en-past": { name: "Past tense verbs", g: function (L) { var v = P(VERBS); return { t: "Yesterday, " + P(NM) + " ______ (" + v[0] + ") " + v[2] + ".", a: txt([v[1]]), w: "“" + v[0] + "” is an irregular verb. Its past tense is “" + v[1] + "”." }; } },
    "en-plural": { name: "Plurals", g: function (L) { var p = P(PLURALS); return { t: "Write the plural of “" + p[0] + "”.", a: txt([p[1]]), w: "One " + p[0] + ", two " + p[1] + "." }; } },
    "en-compare": { name: "Comparing words", g: function (L) { var a = P(ADJ), two = Math.random() < .5;
      return two ? { t: "This " + a[3] + " is ______ (" + a[0] + ") than that one.", a: txt([a[1]]), w: "Comparing two things: “" + a[1] + "”." } : { t: "It is the ______ (" + a[0] + ") " + a[3] + " of them all.", a: txt([a[2]]), w: "Comparing three or more: “" + a[2] + "”." }; } },
    "en-sva": { name: "Subject–verb agreement", mcq: true, g: function (L) { var s = P(SVA); return { k: "mcq", t: s[0].replace("___", "______"), o: s[1], a: s[2], w: s[3] }; } },
  };
  Object.keys(EG).forEach(function (k) { G[k] = EG[k]; });


  /* ---------------- Science question sets (generated from fact tables; MOE primary syllabus) ---------------- */
  var MC = function (t, right, wrong, w) { wrong = wrong.filter(function (x, i) { return x !== right && wrong.indexOf(x) === i; }); var o = shuffleA([right].concat(shuffleA(wrong).slice(0, 3))); return { k: "mcq", t: t, o: o, a: o.indexOf(right), w: w }; };
  function shuffleA(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var others = function (tbl, key) { var r = []; Object.keys(tbl).forEach(function (k) { if (k !== key) r = r.concat(tbl[k]); }); return r; };
  var ANI = { mammal: ["whale", "dolphin", "bat", "cat", "cow", "kangaroo", "monkey", "rabbit", "tiger", "elephant"], bird: ["penguin", "ostrich", "eagle", "owl", "sparrow", "duck", "chicken"], fish: ["shark", "goldfish", "guppy", "salmon", "seahorse", "tuna"], reptile: ["crocodile", "lizard", "snake", "turtle", "tortoise", "gecko"], amphibian: ["frog", "toad", "salamander"], insect: ["ant", "butterfly", "beetle", "grasshopper", "bee", "housefly", "cockroach", "mosquito"] };
  var ANIF = { mammal: "have hair or fur and feed their young with milk", bird: "have feathers and a beak, and lay eggs with hard shells", fish: "live in water, breathe through gills and have fins", reptile: "have dry, scaly skin and lay eggs with leathery shells on land", amphibian: "have moist skin and live both on land and in water", insect: "have three body parts and six legs" };
  var PL = { mammal: "mammals", bird: "birds", fish: "fish", reptile: "reptiles", amphibian: "amphibians", insect: "insects" };
  var MAT = { "is transparent (lets most light through)": [["clear glass", "clear plastic"], ["wood", "cardboard", "metal", "brick", "cloth"]], "is waterproof": [["plastic", "rubber"], ["paper", "cotton cloth", "cardboard", "wool"]], "is flexible": [["rubber", "cloth"], ["glass", "brick", "stone", "ceramic"]], "conducts electricity": [["copper", "steel", "aluminium"], ["plastic", "rubber", "glass", "wood"]], "is attracted to a magnet": [["iron", "steel"], ["aluminium", "copper", "plastic", "wood", "glass"]], "is a good conductor of heat": [["copper", "steel", "aluminium"], ["plastic", "wood", "cloth", "styrofoam"]] };
  var MAGY = ["an iron nail", "a steel paper clip", "a steel pin", "an iron key"], MAGN = ["an aluminium can", "a copper wire", "a plastic ruler", "a wooden pencil", "a glass marble", "a rubber band", "a paper cup"];
  var STATES = { solid: ["ice", "wood", "a stone", "sugar", "a coin"], liquid: ["water", "milk", "cooking oil", "orange juice", "vinegar"], gas: ["steam", "air", "oxygen", "carbon dioxide", "water vapour"] };
  var LIGHT = { transparent: ["clear glass", "clear plastic", "clean water"], translucent: ["tracing paper", "frosted glass", "wax paper"], opaque: ["wood", "cardboard", "metal", "a brick", "a book"] };
  var DIG = [["mouth", "Digestion begins here. Teeth break food into smaller pieces and saliva starts digesting it."], ["gullet", "It carries food from the mouth to the stomach. No digestion takes place here."], ["stomach", "Food is mixed with digestive juices and partly digested."], ["small intestine", "Digestion is completed and digested food is absorbed into the blood."], ["large intestine", "Water is absorbed from the undigested food."]];
  var DIGQ = { mouth: "Where does digestion begin?", gullet: "Which part carries food to the stomach without digesting it?", stomach: "Which organ mixes food with digestive juices and partly digests it?", "small intestine": "In which organ is digested food absorbed into the blood?", "large intestine": "Which organ absorbs water from undigested food?" };
  var LC3 = ["cockroach", "grasshopper", "chicken"], LC4 = ["butterfly", "mosquito", "beetle", "housefly"];
  var CELL = [["nucleus", "It controls all the activities of the cell."], ["cell membrane", "It controls the movement of substances into and out of the cell."], ["cell wall", "It gives a plant cell a regular shape and support."], ["chloroplast", "It contains chlorophyll, which traps light to make food."], ["cytoplasm", "It is where most of the cell's activities take place."]];
  var SYS = [["the heart", "pumps blood around the body"], ["the air sacs in the lungs", "is where oxygen enters the blood and carbon dioxide leaves it"], ["the windpipe", "carries air to and from the lungs"], ["the blood", "carries oxygen and digested food to all parts of the body"], ["the water-carrying tubes", "carries water and mineral salts from the roots to the leaves"], ["the food-carrying tubes", "carries food made in the leaves to other parts of the plant"]];
  var COND = ["copper", "iron", "aluminium", "steel", "pencil lead (graphite)"], INS = ["plastic", "rubber", "wood", "glass", "cloth"];
  var WATER = [["Water droplets form on the outside of a glass of iced water.", "condensation", "Water vapour in the air loses heat to the cold glass and condenses."], ["Wet clothes dry in the sun.", "evaporation", "The water gains heat and evaporates into water vapour."], ["Ice cubes turn into water on a table.", "melting", "The ice gains heat from the surroundings and melts."], ["Water in the freezer turns into ice.", "freezing", "The water loses heat and freezes."], ["A puddle disappears after the rain.", "evaporation", "The water evaporates into the air."], ["The bathroom mirror becomes misty after a hot shower.", "condensation", "Warm water vapour loses heat to the cooler mirror and condenses."], ["Chocolate turns soft and runny in your hand.", "melting", "The chocolate gains heat from your hand and melts."], ["Water in a kettle bubbles rapidly at 100 °C.", "boiling", "Water boils at 100 °C."]];
  var ENER = [["a solar panel", "light energy into electrical energy"], ["an electric fan", "electrical energy into kinetic energy"], ["an electric kettle", "electrical energy into heat energy"], ["a wind turbine", "kinetic energy into electrical energy"], ["a stretched rubber band when released", "elastic potential energy into kinetic energy"], ["a ball falling from a height", "gravitational potential energy into kinetic energy"], ["a green plant making food", "light energy into chemical potential energy"], ["a speaker", "electrical energy into sound energy"]];
  var FORCE = [["makes an apple fall to the ground", "gravitational force"], ["slows down a ball rolling on grass", "frictional force"], ["makes a stretched spring go back to its shape", "elastic spring force"], ["pulls a paper clip towards a magnet", "magnetic force"], ["helps the brakes stop a bicycle", "frictional force"], ["keeps our feet on the ground", "gravitational force"]];
  var CHAINS = [["grass", "grasshopper", "frog", "snake"], ["rice plant", "rat", "snake", "eagle"], ["algae", "small fish", "big fish", "heron"], ["leaves", "caterpillar", "bird", "cat"], ["water plants", "tadpole", "fish", "kingfisher"]];
  var ADAPT = [["A duck has webbed feet.", "swim well in water"], ["A camel stores fat in its hump.", "survive when food is scarce in the desert"], ["A polar bear has thick fur and a layer of fat.", "keep warm in the cold"], ["A cactus has spines instead of broad leaves.", "reduce water loss"], ["A stick insect looks like a twig.", "hide from its predators"], ["An owl has large eyes.", "see well at night"], ["A water lily has large, flat leaves.", "float on water and get sunlight"], ["A fish has gills.", "take in oxygen dissolved in water"]];
  var SG = {
    "sci-animals": { name: "Classifying animals", mcq: true, g: function () { var keys = Object.keys(ANI), k = P(keys);
      if (Math.random() < .5) return MC("Which of these is " + (k === "insect" || k === "amphibian" ? "an " : "a ") + k + "?", P(ANI[k]), others(ANI, k), PL[k].replace(/^./, function (c) { return c.toUpperCase(); }) + " " + ANIF[k] + ".");
      return MC("Which group of animals " + ANIF[k] + "?", PL[k], keys.filter(function (x) { return x !== k; }).map(function (x) { return PL[x]; }), PL[k].replace(/^./, function (c) { return c.toUpperCase(); }) + " " + ANIF[k] + "."); } },
    "sci-materials": { name: "Materials and their properties", mcq: true, g: function () { var k = P(Object.keys(MAT)), m = MAT[k], c = P(m[0]); return MC("Which material " + k + "?", c, m[1], c.replace(/^./, function (z) { return z.toUpperCase(); }) + " " + k.replace(/ \(.*\)/, "") + ". The other materials do not have this property."); } },
    "sci-magnets": { name: "Magnets", mcq: true, g: function () { var r = Math.random();
      if (r < .5) return MC("Which object will be attracted to a magnet?", P(MAGY), MAGN, "Magnets attract objects made of iron, steel, nickel or cobalt.");
      if (r < .75) return MC("The north pole of one magnet is brought near the south pole of another magnet. What happens?", "They attract each other.", ["They repel each other.", "Nothing happens.", "Both magnets lose their magnetism."], "Unlike poles attract; like poles repel.");
      return MC("Two magnets are placed with their north poles facing each other. What happens?", "They repel each other.", ["They attract each other.", "Nothing happens.", "They stick together and stay still."], "Like poles repel."); } },
    "sci-matter": { name: "States of matter", mcq: true, g: function () { var r = Math.random(), k = P(["solid", "liquid", "gas"]);
      if (r < .5) return MC("Which of these is a " + k + " at room temperature?", P(STATES[k]), others(STATES, k), k === "gas" ? "A gas has no definite shape or volume." : k === "liquid" ? "A liquid has a definite volume but takes the shape of its container." : "A solid has a definite shape and volume.");
      var Q = { solid: "Which state of matter has a definite shape and a definite volume?", liquid: "Which state of matter has a definite volume but no definite shape?", gas: "Which state of matter can be compressed and has no definite volume?" };
      return MC(Q[k], k, ["solid", "liquid", "gas"].filter(function (x) { return x !== k; }).concat(["none of them"]), "Solid: definite shape and volume. Liquid: definite volume only. Gas: neither, and it can be compressed."); } },
    "sci-heat": { name: "Heat and temperature", mcq: true, g: function () { var r = Math.random();
      if (r < .35) return MC("Which material is the best conductor of heat?", P(["copper", "aluminium", "steel"]), ["plastic", "wood", "cloth", "styrofoam"], "Metals are good conductors of heat.");
      if (r < .6) { var x = P([["A cup of hot tea is left on a table.", "The tea loses heat to the surroundings."], ["A cold can of drink is left in a warm room.", "The can gains heat from the surroundings."], ["A metal spoon is placed in hot soup.", "The spoon gains heat from the soup."]]); return MC(x[0] + " Which statement is correct?", x[1], ["Cold flows from the drink to the room.", "No heat is gained or lost.", "Heat flows from a colder object to a hotter one."], "Heat flows from a hotter place to a colder place."); }
      if (r < .8) return MC("Why are the handles of cooking pots often made of plastic or wood?", "They are poor conductors of heat.", ["They are good conductors of heat.", "They are shiny.", "They are magnetic."], "Poor conductors of heat stop the handle from becoming too hot to hold.");
      return MC("What happens to a metal rod when it gains heat?", "It expands.", ["It contracts.", "It loses mass.", "It becomes a liquid at once."], "Most materials expand when they gain heat and contract when they lose heat."); } },
    "sci-light": { name: "Light and shadows", mcq: true, g: function () { var r = Math.random(), k = P(Object.keys(LIGHT));
      if (r < .55) return MC("Which of these is " + k + "?", P(LIGHT[k]), others(LIGHT, k), "Transparent: lets most light through. Translucent: lets some light through. Opaque: lets no light through.");
      if (r < .8) return MC("How is a shadow formed?", "An opaque object blocks light.", ["Light passes through a transparent object.", "An object gives out its own light.", "Light is reflected by a mirror."], "A shadow forms where light is blocked.");
      return MC("A torch is moved closer to a toy in front of a screen. What happens to the toy's shadow?", "It becomes bigger.", ["It becomes smaller.", "It disappears.", "It stays the same size."], "The closer the light source, the more light the object blocks."); } },
    "sci-digest": { name: "Digestive system", mcq: true, g: function () { var d = P(DIG); return MC(DIGQ[d[0]], d[0], DIG.map(function (x) { return x[0]; }).filter(function (x) { return x !== d[0]; }), d[1]); } },
    "sci-cycles": { name: "Life cycles", mcq: true, g: function () { var r = Math.random();
      if (r < .5) return MC("Which animal has a three-stage life cycle?", P(LC3), LC4, "Three stages: egg, young (nymph or chick), adult. Four stages: egg, larva, pupa, adult.");
      if (r < .8) return MC("Which animal has a pupa stage in its life cycle?", P(LC4), LC3.concat(["frog"]), "Animals with four stages (egg, larva, pupa, adult) have a pupa stage.");
      return MC("In which stage of its life cycle does a mosquito live in water and feed?", "larva", ["egg", "pupa", "adult"], "The larva lives in water and feeds; the pupa does not feed."); } },
    "sci-cells": { name: "Cells", mcq: true, g: function () { if (Math.random() < .25) return MC("Which part is found in a leaf cell but not in a human cheek cell?", P(["cell wall", "chloroplast"]), ["nucleus", "cell membrane", "cytoplasm"], "Plant cells have a cell wall, and cells in green parts have chloroplasts. Animal cells have neither.");
      var c = P(CELL); return MC("Which part of a cell has this function? " + c[1], c[0], CELL.map(function (x) { return x[0]; }).filter(function (x) { return x !== c[0]; }), c[1]); } },
    "sci-systems": { name: "Body and plant systems", mcq: true, g: function () { var s = P(SYS); return MC("Which part does this job: it " + s[1] + "?", s[0], SYS.map(function (x) { return x[0]; }).filter(function (x) { return x !== s[0]; }), "This is the job of " + s[0] + "."); } },
    "sci-elec": { name: "Electricity", mcq: true, g: function () { var r = Math.random();
      if (r < .4) return MC("Which of these is an electrical conductor?", P(COND), INS, "Metals and graphite conduct electricity.");
      if (r < .6) return MC("Which of these is an electrical insulator?", P(INS), COND, "Plastic, rubber, wood, glass and cloth do not conduct electricity.");
      if (r < .8) return MC("Two bulbs are connected in series. One bulb fuses. What happens to the other bulb?", "It goes out.", ["It becomes brighter.", "It stays lit.", "It flickers but stays lit."], "In a series circuit there is only one path, so the circuit is broken.");
      return MC("Two bulbs are connected in parallel. One bulb fuses. What happens to the other bulb?", "It stays lit.", ["It goes out.", "It becomes dimmer and goes out.", "It explodes."], "In a parallel circuit, the other bulb still has its own closed path."); } },
    "sci-water": { name: "Water cycle and changes of state", mcq: true, g: function () { var w = P(WATER); return MC(w[0] + " Which process is this?", w[1], ["evaporation", "condensation", "melting", "freezing", "boiling"].filter(function (x) { return x !== w[1]; }), w[2]); } },
    "sci-energy": { name: "Energy conversion", mcq: true, g: function () { var e = P(ENER); return MC("What is the main energy conversion in " + e[0] + "?", e[1], ENER.map(function (x) { return x[1]; }).filter(function (x) { return x !== e[1]; }), "In " + e[0] + ", " + e[1].replace(" into ", " is converted into ") + "."); } },
    "sci-forces": { name: "Forces", mcq: true, g: function () { var f = P(FORCE); return MC("Which force " + f[0] + "?", f[1], ["gravitational force", "frictional force", "elastic spring force", "magnetic force"].filter(function (x) { return x !== f[1]; }), "The " + f[1] + " " + f[0] + "."); } },
    "sci-food": { name: "Food chains", mcq: true, g: function () { var c = P(CHAINS), s = c.join(" → "), r = Math.random(), i = R(1, 2);
      if (r < .3) return MC("In this food chain: " + s + ", which organism is the producer?", c[0], c.slice(1), "The producer is the plant (or algae). It makes its own food.");
      if (r < .65) { var oth = P(CHAINS.filter(function (x) { return x !== c; })); return MC("In this food chain: " + s + ", which organism is the prey of the " + c[i + 1] + "?", c[i], c.filter(function (_, k) { return k !== i && k !== i + 1; }).concat([oth[2], oth[3]]).filter(function (x) { return c.indexOf(x) !== i; }), "The arrow points from the prey to the animal that eats it."); }
      var pl = function (w) { return /fish$/.test(w) ? w : w + "s"; };
      return MC("In this food chain: " + s + ", what would most likely happen to the number of " + pl(c[1]) + " at first if all the " + pl(c[2]) + " died out?", "It would increase.", ["It would decrease.", "It would stay the same.", "They would all die out."], "With fewer predators, more of the " + pl(c[1]) + " survive."); } },
    "sci-adapt": { name: "Adaptations", mcq: true, g: function () { var a = P(ADAPT); return MC(a[0] + " This helps it to ______.", a[1], ADAPT.map(function (x) { return x[1]; }).filter(function (x) { return x !== a[1]; }), a[0] + " This helps it to " + a[1] + "."); } },
  };
  Object.keys(SG).forEach(function (k) { G[k] = SG[k]; });
  var SCI = { p3: ["sci-animals", "sci-materials", "sci-magnets"], p4: ["sci-matter", "sci-heat", "sci-light", "sci-digest", "sci-cycles"], p5: ["sci-cells", "sci-systems", "sci-elec", "sci-water"], p6: ["sci-energy", "sci-forces", "sci-food", "sci-adapt", "sci-cells", "sci-elec", "sci-water"] };


  /* ---------------- Chinese (华文) question sets ---------------- */
  var ZLV = "p3";
  var ZW1 = [["学校", "xué xiào", "school"], ["老师", "lǎo shī", "teacher"], ["同学", "tóng xué", "classmate"], ["教室", "jiào shì", "classroom"], ["作业", "zuò yè", "homework"], ["考试", "kǎo shì", "exam"], ["苹果", "píng guǒ", "apple"], ["电脑", "diàn nǎo", "computer"], ["飞机", "fēi jī", "aeroplane"], ["公园", "gōng yuán", "park"], ["医生", "yī shēng", "doctor"], ["熊猫", "xióng māo", "panda"], ["蝴蝶", "hú dié", "butterfly"], ["太阳", "tài yáng", "sun"], ["下雨", "xià yǔ", "to rain"], ["快乐", "kuài lè", "happy"], ["帮助", "bāng zhù", "to help"], ["生日", "shēng rì", "birthday"], ["礼物", "lǐ wù", "present (gift)"], ["厨房", "chú fáng", "kitchen"], ["超市", "chāo shì", "supermarket"], ["地铁", "dì tiě", "MRT train"], ["天气", "tiān qì", "weather"], ["图书馆", "tú shū guǎn", "library"], ["自行车", "zì xíng chē", "bicycle"], ["比赛", "bǐ sài", "competition"], ["冰淇淋", "bīng qí lín", "ice cream"], ["动物园", "dòng wù yuán", "zoo"], ["游泳", "yóu yǒng", "to swim"]];
  var ZW2 = [["环境", "huán jìng", "environment"], ["健康", "jiàn kāng", "healthy"], ["安全", "ān quán", "safe"], ["成绩", "chéng jì", "results (grades)"], ["准备", "zhǔn bèi", "to prepare"], ["骄傲", "jiāo ào", "proud"], ["勇敢", "yǒng gǎn", "brave"], ["鼓励", "gǔ lì", "to encourage"], ["失望", "shī wàng", "disappointed"], ["惊讶", "jīng yà", "surprised"], ["犹豫", "yóu yù", "to hesitate"], ["珍惜", "zhēn xī", "to treasure"], ["道歉", "dào qiàn", "to apologise"], ["责任", "zé rèn", "responsibility"], ["尊重", "zūn zhòng", "to respect"], ["坚持", "jiān chí", "to persevere"], ["耐心", "nài xīn", "patient"], ["邻居", "lín jū", "neighbour"], ["社区", "shè qū", "community"], ["浪费", "làng fèi", "to waste"], ["保护", "bǎo hù", "to protect"], ["经验", "jīng yàn", "experience"], ["挑战", "tiǎo zhàn", "challenge"], ["满意", "mǎn yì", "satisfied"], ["紧张", "jǐn zhāng", "nervous"], ["感激", "gǎn jī", "grateful"], ["体贴", "tǐ tiē", "considerate"], ["诚实", "chéng shí", "honest"]];
  var ZWORDS = function () { return /p[56]/.test(ZLV) ? (Math.random() < .7 ? ZW2 : ZW1) : ZW1; };
  var TONE = { a: "āáǎà", e: "ēéěè", i: "īíǐì", o: "ōóǒò", u: "ūúǔù", "ü": "ǖǘǚǜ" };
  function retone(py) { var syl = py.split(" "), idx = []; syl.forEach(function (s, i) { for (var v in TONE) if (new RegExp("[" + TONE[v] + "]").test(s)) idx.push(i); }); if (!idx.length) return py;
    var i = P(idx), s = syl[i]; for (var v in TONE) { var m = s.match(new RegExp("[" + TONE[v] + "]")); if (m) { var cur = TONE[v].indexOf(m[0]), nt = (cur + R(1, 3)) % 4; syl[i] = s.replace(m[0], TONE[v][nt]); break; } } return syl.join(" "); }
  function pyWrong(py) { var out = []; for (var t = 0; t < 40 && out.length < 3; t++) { var w = retone(Math.random() < .5 ? py : retone(py)); if (w !== py && out.indexOf(w) < 0) out.push(w); } return out; }
  var MW = [["书", "本"], ["猫", "只"], ["鱼", "条", "只"], ["纸", "张"], ["汽车", "辆", "台"], ["雨伞", "把"], ["衣服", "件"], ["花", "朵", "支"], ["树", "棵"], ["马", "匹", "只"], ["山", "座"], ["飞机", "架", "台"], ["信", "封"], ["铅笔", "支"], ["饭", "碗"], ["帽子", "顶"], ["蛋糕", "块"], ["电脑", "台"], ["鸟", "只"], ["桌子", "张"], ["河", "条"], ["椅子", "把", "张"]];
  var ZSYN = [["美丽", "漂亮"], ["高兴", "快乐"], ["立刻", "马上"], ["突然", "忽然"], ["着急", "焦急"], ["温暖", "暖和"], ["特别", "格外"], ["帮助", "帮忙"], ["喜欢", "喜爱"], ["宽阔", "宽广"], ["仔细", "细心"], ["生气", "愤怒"], ["安静", "宁静"], ["害怕", "恐惧"], ["发现", "发觉"], ["朋友", "伙伴"], ["赶快", "赶紧"], ["本领", "本事"], ["惊讶", "吃惊"], ["讨厌", "厌恶"]];
  var ZANT = [["高", "矮"], ["快", "慢"], ["冷", "热"], ["早", "晚"], ["胖", "瘦"], ["长", "短"], ["开心", "难过"], ["安全", "危险"], ["干净", "肮脏"], ["勇敢", "胆小"], ["进步", "退步"], ["成功", "失败"], ["简单", "复杂"], ["热闹", "冷清"], ["粗心", "细心"], ["增加", "减少"], ["坚强", "软弱"], ["节约", "浪费"], ["前进", "后退"], ["熟悉", "陌生"], ["光明", "黑暗"], ["整齐", "凌乱"]];
  var ZFILL = [["妹妹把房间打扫得很（　　）。", "干净", ["安静", "认真", "热闹"]], ["下雨了，我们（　　）把衣服收进来吧。", "赶快", ["慢慢", "偶尔", "已经"]], ["他做功课很（　　），从来不出错。", "仔细", ["粗心", "马虎", "着急"]], ["小明（　　）了自己的错误，向老师道歉。", "承认", ["否认", "拒绝", "浪费"]], ["我们要（　　）用水，不要浪费。", "节约", ["浪费", "污染", "打开"]], ["这道题太（　　）了，我一下子就做完了。", "简单", ["复杂", "困难", "奇怪"]], ["比赛开始了，大家都很（　　），手心都出汗了。", "紧张", ["轻松", "舒服", "满意"]], ["奶奶生病了，妈妈（　　）地照顾她。", "耐心", ["粗心", "生气", "骄傲"]], ["他每天坚持跑步，身体越来越（　　）。", "健康", ["危险", "安静", "失望"]], ["这件事是我的（　　），我会负责到底。", "责任", ["经验", "挑战", "成绩"]], ["看到妈妈送的礼物，我（　　）得跳了起来。", "高兴", ["难过", "害怕", "生气"]], ["我们要（　　）环境，不要乱丢垃圾。", "保护", ["浪费", "破坏", "污染"]]];
  var ZG = {
    "zh-pinyin": { name: "汉语拼音 Hanyu Pinyin", mcq: true, g: function () { var w = P(ZWORDS());
      if (Math.random() < .6) return MC("选出词语的正确汉语拼音：<b>" + w[0] + "</b>", w[1], pyWrong(w[1]), w[0] + " 读作 " + w[1] + "。");
      var pool = ZWORDS().filter(function (x) { return x !== w; }); return MC("哪一个词语的汉语拼音是 <b>" + w[1] + "</b>？", w[0], shuffleA(pool).slice(0, 3).map(function (x) { return x[0]; }), w[1] + " 是 " + w[0] + "。"); } },
    "zh-meaning": { name: "词语意思 Word meanings", mcq: true, g: function () { var all = ZWORDS(), w = P(all), oth = shuffleA(all.filter(function (x) { return x !== w; })).slice(0, 3);
      if (Math.random() < .5) return MC("Which word means “" + w[2] + "”?", w[0], oth.map(function (x) { return x[0]; }), w[0] + " (" + w[1] + ") means “" + w[2] + "”.");
      return MC("“" + w[0] + "” (" + w[1] + ") means ______.", w[2], oth.map(function (x) { return x[2]; }), w[0] + " means “" + w[2] + "”."); } },
    "zh-mw": { name: "量词 Measure words", mcq: true, g: function () { var m = P(MW), wrong = MW.map(function (x) { return x[1]; }).filter(function (x) { return x !== m[1] && x !== m[2]; });
      return MC("选出正确的量词：一（　　）" + m[0], m[1], wrong, "我们说“一" + m[1] + m[0] + "”。"); } },
    "zh-syn": { name: "近义词 Similar words", mcq: true, g: function () { var p = P(ZSYN), f = Math.random() < .5, a = f ? p[0] : p[1], b = f ? p[1] : p[0];
      return MC("选出“" + a + "”的近义词。", b, ZSYN.filter(function (x) { return x !== p; }).map(function (x) { return x[R(0, 1)]; }), "“" + a + "”和“" + b + "”的意思相近。"); } },
    "zh-ant": { name: "反义词 Opposite words", mcq: true, g: function () { var p = P(ZANT), f = Math.random() < .5, a = f ? p[0] : p[1], b = f ? p[1] : p[0];
      return MC("选出“" + a + "”的反义词。", b, ZANT.filter(function (x) { return x !== p; }).map(function (x) { return x[R(0, 1)]; }), "“" + a + "”的反义词是“" + b + "”。"); } },
    "zh-fill": { name: "选词填空 Fill in the blank", mcq: true, g: function () { var f = P(ZFILL); return MC(f[0], f[1], f[2], "正确答案是“" + f[1] + "”：" + f[0].replace("（　　）", "“" + f[1] + "”")); } },
  };
  Object.keys(ZG).forEach(function (k) { G[k] = ZG[k]; });
  var ZH = { p3: ["zh-pinyin", "zh-meaning", "zh-mw", "zh-ant", "zh-fill"], p4: ["zh-pinyin", "zh-meaning", "zh-mw", "zh-syn", "zh-ant", "zh-fill"], p5: ["zh-pinyin", "zh-meaning", "zh-mw", "zh-syn", "zh-ant", "zh-fill"], p6: ["zh-pinyin", "zh-meaning", "zh-mw", "zh-syn", "zh-ant", "zh-fill"] };


  /* ---------------- Chinese: reading comprehension (original passages), idioms and Higher Chinese words ---------------- */
  var ZREAD = [
    { lv: ["p3"], title: "小明的生日", text: "今天是小明的生日。早上，妈妈给他做了一碗长寿面。小明一边吃面，一边看着窗外。下午，他的好朋友小华和小美来到他家，给他带来了一本故事书和一盒彩色笔。大家一起唱生日歌，吃蛋糕，玩得非常开心。晚上，小明在日记里写道：“今天是我最快乐的一天！”",
      qs: [["早上，妈妈给小明做了什么？", "一碗长寿面", ["一个蛋糕", "一盒饼干", "一碗米饭"], "第一段说：“妈妈给他做了一碗长寿面。”"], ["小华和小美送给小明什么礼物？", "一本故事书和一盒彩色笔", ["一个蛋糕和一张卡片", "一个玩具和一本故事书", "一盒彩色笔和一个书包"], "文中说他们“带来了一本故事书和一盒彩色笔”。"], ["小明觉得这一天怎么样？", "非常快乐", ["有点无聊", "很难过", "很累"], "日记里写着：“今天是我最快乐的一天！”"], ["小明在什么时候写日记？", "晚上", ["早上", "中午", "下午"], "文中说：“晚上，小明在日记里写道……”"]] },
    { lv: ["p3", "p4"], title: "爱护公园", text: "星期天，丽丽和爸爸到公园去散步。公园里的花开得五颜六色，小鸟在树上唱歌。走着走着，丽丽看到一个小男孩把喝完的饮料瓶丢在草地上。丽丽走过去，捡起瓶子，对小男孩说：“我们一起把垃圾丢进垃圾桶吧，这样公园才会干净。”小男孩不好意思地点点头，跟着丽丽把瓶子丢进了垃圾桶。爸爸摸摸丽丽的头，说：“你做得很好！”",
      qs: [["丽丽和谁去公园？", "爸爸", ["妈妈", "哥哥", "同学"], "第一句：“丽丽和爸爸到公园去散步。”"], ["小男孩做了什么不对的事？", "把饮料瓶丢在草地上", ["在草地上跑来跑去", "摘公园里的花", "大声唱歌"], "丽丽看到小男孩“把喝完的饮料瓶丢在草地上”。"], ["小男孩为什么“不好意思”？", "他知道自己做错了", ["他不认识丽丽", "他的瓶子不见了", "他想回家"], "丽丽提醒他以后，他知道乱丢垃圾是不对的。"], ["这个故事告诉我们什么？", "要保持公园清洁", ["要多喝饮料", "要常常去公园", "要跟爸爸散步"], "丽丽说：“这样公园才会干净。”"]] },
    { lv: ["p4", "p5"], title: "下雨天", text: "放学的时候，天空忽然下起了大雨。同学们都没有带雨伞，只好在走廊上等。志明看见住在附近的小英站在一旁，很着急的样子。原来小英的妈妈今天要加班，没有人来接她。志明的爸爸来了，志明请爸爸顺路送小英回家。小英高兴地说：“谢谢你们！”志明笑着说：“同学之间应该互相帮助。”",
      qs: [["同学们为什么在走廊上等？", "他们没有带雨伞", ["他们要等老师", "他们在玩游戏", "学校还没放学"], "文中说：“同学们都没有带雨伞，只好在走廊上等。”"], ["小英为什么很着急？", "没有人来接她", ["她的书包不见了", "她生病了", "她忘了带作业"], "小英的妈妈要加班，“没有人来接她”。"], ["谁送小英回家？", "志明的爸爸", ["小英的妈妈", "老师", "志明的妈妈"], "志明“请爸爸顺路送小英回家”。"], ["志明是一个怎样的孩子？", "乐于助人", ["很粗心", "很胆小", "很骄傲"], "志明主动帮助小英，还说同学之间应该互相帮助。"]] },
    { lv: ["p5", "p6"], title: "第一次比赛", text: "为了参加学校的演讲比赛，美玲准备了整整两个星期。她每天放学后都对着镜子练习，还请妈妈当她的听众。比赛那天，轮到美玲上台时，她的心跳得很快，手也在发抖。她深深地吸了一口气，想起妈妈说的话：“只要尽力就好。”于是，她慢慢地把演讲稿讲完了。虽然美玲只得了第三名，但是她觉得很满足，因为她战胜了自己的紧张。",
      qs: [["美玲为比赛准备了多久？", "两个星期", ["两天", "一个月", "一个星期"], "文中说：“美玲准备了整整两个星期。”"], ["美玲上台时为什么手在发抖？", "她很紧张", ["她很冷", "她很生气", "她生病了"], "心跳得很快、手在发抖，都表示她很紧张。"], ["什么话帮助美玲平静下来？", "“只要尽力就好。”", ["“你一定会得第一名。”", "“不要上台了。”", "“快点讲完吧。”"], "她想起妈妈说的话：“只要尽力就好。”"], ["美玲为什么觉得很满足？", "她战胜了自己的紧张", ["她得了第一名", "比赛很快就结束了", "妈妈给她买了礼物"], "最后一句：“因为她战胜了自己的紧张。”"]] },
    { lv: ["p5", "p6"], title: "小树苗", text: "爷爷在院子里种了一棵小树苗。小杰每天放学后都会去看它，给它浇水。有一天晚上，下了一场暴风雨，小树苗被吹得东倒西歪。第二天早上，小杰看见小树苗弯着腰，难过得差点哭出来。爷爷却说：“别担心，只要它的根还在土里，就能重新站起来。”爷爷用木棍和绳子把小树苗扶正。几个星期后，小树苗果然长出了新叶子。小杰明白了，遇到困难不要轻易放弃。",
      qs: [["小杰每天放学后做什么？", "给小树苗浇水", ["帮爷爷种菜", "在院子里踢球", "做功课"], "文中说小杰每天放学后都会去看小树苗，“给它浇水”。"], ["小树苗为什么东倒西歪？", "晚上下了一场暴风雨", ["小杰忘了浇水", "爷爷把它拔起来了", "小狗把它撞倒了"], "“下了一场暴风雨，小树苗被吹得东倒西歪。”"], ["爷爷怎样帮助小树苗？", "用木棍和绳子把它扶正", ["把它种到花盆里", "给它施很多肥料", "把它搬进屋子里"], "“爷爷用木棍和绳子把小树苗扶正。”"], ["小杰从这件事中明白了什么？", "遇到困难不要轻易放弃", ["下雨天不要出门", "种树很容易", "爷爷很会做木工"], "最后一句说出了小杰明白的道理。"]] },
    { lv: ["p6"], title: "一张旧照片", text: "整理房间时，我在抽屉里发现了一张旧照片。照片里，一个瘦小的男孩坐在轮椅上，旁边站着一位年轻的女护士，两人都笑得很灿烂。我拿着照片去问爸爸。爸爸看了很久，才告诉我，那个男孩就是他自己。小时候，他因为一场车祸在医院住了半年，是那位护士每天陪他练习走路，鼓励他不要放弃。爸爸说，多年来，他一直想找到那位护士，亲口向她说声谢谢。听完后，我决定帮爸爸在网上寻找她。",
      qs: [["“我”在哪里发现了旧照片？", "抽屉里", ["书架上", "爸爸的钱包里", "相册里"], "第一句：“我在抽屉里发现了一张旧照片。”"], ["照片里的男孩是谁？", "小时候的爸爸", ["“我”的哥哥", "护士的儿子", "爸爸的朋友"], "爸爸告诉“我”，“那个男孩就是他自己”。"], ["护士怎样帮助男孩？", "每天陪他练习走路，鼓励他", ["送他一张照片", "帮他找到工作", "带他去旅行"], "护士“每天陪他练习走路，鼓励他不要放弃”。"], ["爸爸多年来一直想做什么？", "亲口向护士道谢", ["再去医院住院", "学习当护士", "买一辆轮椅"], "爸爸“一直想找到那位护士，亲口向她说声谢谢”。"], ["“我”最后决定做什么？", "帮爸爸在网上寻找那位护士", ["把照片丢掉", "自己去医院当护士", "把照片挂在墙上"], "最后一句说出了“我”的决定。"]] }];
  var IDIOM = [["一心一意", "wholeheartedly, with full attention"], ["半途而废", "to give up halfway"], ["井底之蛙", "someone who knows little of the world (a frog in a well)"], ["画蛇添足", "to spoil something by adding what is not needed"], ["守株待兔", "to wait for luck instead of working"], ["自言自语", "to talk to oneself"], ["五颜六色", "very colourful"], ["争先恐后", "to rush to be the first"], ["兴高采烈", "in high spirits, very happy"], ["千辛万苦", "countless hardships"], ["专心致志", "fully concentrated"], ["手忙脚乱", "in a frantic rush"], ["目不转睛", "to stare without moving one's eyes"], ["津津有味", "with great enjoyment"], ["无精打采", "listless, in low spirits"], ["迫不及待", "unable to wait"], ["小心翼翼", "very carefully"], ["恍然大悟", "to suddenly understand"], ["一模一样", "exactly alike"], ["东张西望", "to look around in all directions"]];
  var IFILL = [["他（　　）地看着电视，连妈妈叫他都没听见。", "目不转睛", ["手忙脚乱", "五颜六色", "无精打采"]], ["弟弟（　　）地吃着冰淇淋。", "津津有味", ["半途而废", "东张西望", "千辛万苦"]], ["放学铃声一响，同学们（　　）地跑出教室。", "争先恐后", ["小心翼翼", "无精打采", "自言自语"]], ["做事不能（　　），要坚持到底。", "半途而废", ["一心一意", "专心致志", "兴高采烈"]], ["他昨晚没睡好，今天上课（　　）。", "无精打采", ["兴高采烈", "津津有味", "目不转睛"]], ["听了老师的解释，我才（　　）。", "恍然大悟", ["手忙脚乱", "东张西望", "争先恐后"]], ["这对双胞胎姐妹长得（　　），很难分辨。", "一模一样", ["五颜六色", "千辛万苦", "一心一意"]], ["妈妈（　　）地捧着刚出炉的蛋糕。", "小心翼翼", ["争先恐后", "无精打采", "半途而废"]], ["收到礼物，弟弟（　　）地跳了起来。", "兴高采烈", ["无精打采", "小心翼翼", "半途而废"]], ["他（　　）地做功课，一点也不分心。", "专心致志", ["东张西望", "手忙脚乱", "无精打采"]]];
  var ZW3 = [["欣赏", "xīn shǎng", "to appreciate"], ["珍贵", "zhēn guì", "precious"], ["慷慨", "kāng kǎi", "generous"], ["沮丧", "jǔ sàng", "dejected"], ["谦虚", "qiān xū", "modest"], ["灿烂", "càn làn", "bright and brilliant"], ["坚韧", "jiān rèn", "resilient"], ["憧憬", "chōng jǐng", "to look forward to"], ["依依不舍", "yī yī bù shě", "reluctant to part"], ["惭愧", "cán kuì", "ashamed"], ["欣慰", "xīn wèi", "gratified"], ["忐忑", "tǎn tè", "anxious, uneasy"], ["狼狈", "láng bèi", "in an awkward plight"], ["炫耀", "xuàn yào", "to show off"], ["宁静", "níng jìng", "tranquil"]];
  var ZG2 = {
    "zh-read": { name: "阅读理解 Reading", mcq: true, g: function () { var ps = ZREAD.filter(function (p) { return p.lv.indexOf(ZLV) >= 0; }), p = P(ps.length ? ps : ZREAD), q = P(p.qs);
      var m = MC(q[0], q[1], q[2], q[3]); m.t = '<div class="ttp-ctx ttp-passage"><b>' + p.title + "</b><br>" + p.text + "</div>" + q[0]; return m; } },
    "zh-idiom": { name: "成语 Idioms", mcq: true, g: function () { if (Math.random() < .5) { var f = P(IFILL); return MC(f[0], f[1], f[2], "“" + f[1] + "”最适合这个句子。"); }
      var i = P(IDIOM); return MC("“" + i[0] + "” means ______.", i[1], IDIOM.filter(function (x) { return x !== i && !(/一心一意|专心致志/.test(i[0]) && /一心一意|专心致志/.test(x[0])); }).map(function (x) { return x[1]; }), "“" + i[0] + "” means “" + i[1] + "”."); } },
    "zh-hcl": { name: "高级华文词语 Higher Chinese words", mcq: true, g: function () { var w = P(ZW3), oth = shuffleA(ZW3.filter(function (x) { return x !== w; })).slice(0, 3), r = Math.random();
      if (r < .4) return MC("选出词语的正确汉语拼音：<b>" + w[0] + "</b>", w[1], pyWrong(w[1]), w[0] + " 读作 " + w[1] + "。");
      if (r < .7) return MC("Which word means “" + w[2] + "”?", w[0], oth.map(function (x) { return x[0]; }), w[0] + " (" + w[1] + ") means “" + w[2] + "”.");
      return MC("“" + w[0] + "” (" + w[1] + ") means ______.", w[2], oth.map(function (x) { return x[2]; }), w[0] + " means “" + w[2] + "”."); } },
  };
  Object.keys(ZG2).forEach(function (k) { G[k] = ZG2[k]; });
  ZH.p3.push("zh-read"); ZH.p4.push("zh-read"); ZH.p5.push("zh-read", "zh-idiom", "zh-hcl"); ZH.p6.push("zh-read", "zh-idiom", "zh-hcl");

  /* ---------------- more English drills ---------------- */
  var SPELL = [["necessary", "neccessary", "necesary"], ["separate", "seperate", "seprate"], ["beautiful", "beutiful", "beatiful"], ["because", "becuase", "becaus"], ["friend", "freind", "frend"], ["believe", "beleive", "belive"], ["receive", "recieve", "receeve"], ["environment", "enviroment", "envirnment"], ["Wednesday", "Wensday", "Wednsday"], ["February", "Febuary", "Febrary"], ["definitely", "definately", "definitly"], ["tomorrow", "tommorow", "tomorow"], ["library", "libary", "librery"], ["surprise", "suprise", "surprize"], ["address", "adress", "addres"], ["different", "diffrent", "diferent"], ["government", "goverment", "govermant"], ["embarrass", "embarass", "embarras"], ["restaurant", "restaraunt", "resturant"], ["exercise", "excercise", "exersise"], ["interesting", "intresting", "interisting"], ["knowledge", "knowlege", "knoledge"], ["neighbour", "nieghbour", "neighbor"], ["favourite", "favourate", "favorite"], ["immediately", "immediatly", "imediately"], ["probably", "probly", "probabaly"]];
  var SYN = [["big", "large"], ["happy", "glad"], ["angry", "furious"], ["small", "tiny"], ["quick", "fast"], ["brave", "courageous"], ["tired", "exhausted"], ["begin", "start"], ["finish", "end"], ["shout", "yell"], ["gift", "present"], ["rich", "wealthy"], ["difficult", "hard"], ["close", "shut"], ["scared", "afraid"], ["clever", "smart"], ["quiet", "silent"], ["kind", "caring"], ["sad", "unhappy"], ["rush", "hurry"]];
  var CONJ = [["Siti was tired, ______ she went to bed early.", "so", ["because", "although", "unless"]], ["Ali stayed at home ______ he was sick.", "because", ["so", "unless", "although"]], ["______ it was raining, the match continued.", "Although", ["Because", "Unless", "So"]], ["I wanted to buy the book, ______ I did not have enough money.", "but", ["so", "because", "unless"]], ["You will miss the bus ______ you hurry.", "unless", ["because", "so", "although"]], ["Wait here ______ I come back.", "until", ["because", "so", "unless"]], ["Ken ran fast ______ he could catch the bus.", "so that", ["although", "unless", "until"]], ["He was hungry, ______ he ate two sandwiches.", "so", ["but", "unless", "although"]], ["______ she studied hard, she did not do well.", "Although", ["Because", "So", "Unless"]], ["Mother scolded Tom ______ he broke the vase.", "because", ["so", "although", "unless"]], ["Bring an umbrella ______ it rains.", "in case", ["although", "so", "until"]], ["We cannot go out ______ we finish our homework.", "until", ["because", "although", "so"]]];
  var EG2 = {
    "en-spell": { name: "Spelling", mcq: true, g: function () { var s = P(SPELL); var sw = s[0].length > 4 ? s[0].slice(0, 2) + s[0][3] + s[0][2] + s[0].slice(4) : s[0] + "e"; return MC("Which word is spelt correctly?", s[0], [s[1], s[2], sw === s[0] ? s[0] + "e" : sw], "The correct spelling is “" + s[0] + "”."); } },
    "en-syn": { name: "Words with similar meanings", mcq: true, g: function () { var s = P(SYN); return MC("Which word means almost the same as “" + s[0] + "”?", s[1], SYN.filter(function (x) { return x !== s; }).map(function (x) { return x[1]; }), "“" + s[0] + "” and “" + s[1] + "” have similar meanings."); } },
    "en-conj": { name: "Joining words", mcq: true, g: function () { var c = P(CONJ); return MC(c[0], c[1], c[2], "“" + c[1] + "” is the joining word that makes sense here."); } },
  };
  Object.keys(EG2).forEach(function (k) { G[k] = EG2[k]; EG[k] = EG2[k]; });

  /* ---------------- "Learn it first" lessons for every Maths topic: key idea + tip; worked examples come from the generator ---------------- */
  var LEARN = {
    "p3-add": ["Line up the digits by place value: ones under ones, tens under tens. Add or subtract from the ones place, regrouping when you need to.", "In word problems, look for clue words: “altogether” means add, “how many more” or “left” means subtract."],
    "p3-mul": ["Multiplication is repeated addition: 4 × 7 means 4 groups of 7. For bigger numbers, multiply the ones, then the tens, then the hundreds, and add any carried numbers.", "Know your 6, 7, 8 and 9 times tables by heart. They come up in every topic."],
    "p3-div": ["Division shares a number into equal groups. Use the times tables backwards: 56 ÷ 8 = 7 because 8 × 7 = 56. What cannot be shared equally is the remainder.", "The remainder must always be smaller than the number you divide by."],
    "p3-frac": ["Equivalent fractions have the same value: multiply or divide the numerator and denominator by the same number. To add fractions, make the denominators the same, then add the numerators.", "Always give your answer in its simplest form."],
    "p3-money": ["Line up the decimal points when you add or subtract money. Change = amount paid − cost.", "$4.05 means 4 dollars and 5 cents. Do not write $4.5 for 4 dollars 5 cents."],
    "p3-time": ["1 hour = 60 minutes. To find how long something lasts, count on to the next hour, then count the rest.", "Do not subtract times like ordinary numbers: 10.10 − 9.20 is not 90 minutes."],
    "p3-meas": ["1 m = 100 cm, 1 km = 1000 m, 1 kg = 1000 g, 1 ℓ = 1000 ml. Change everything to the smaller unit before you add or subtract.", "Check which unit the question asks for in the answer."],
    "p3-area": ["Perimeter is the distance around a shape: add all the sides. Area is the space inside a rectangle: length × breadth, in square units like cm².", "Perimeter uses cm; area uses cm²."],
    "p4-fm": ["A factor divides a number exactly. A multiple is the number times 1, 2, 3 and so on. The smallest common multiple is the first number in both times tables.", "1 and the number itself are always factors."],
    "p4-mul": ["Multiply by a 2-digit number in two steps: multiply by the ones, then by the tens (add a 0), then add the two answers. For division, divide from the biggest place value first.", "Estimate first so you can tell if your answer is sensible."],
    "p4-fset": ["To find a fraction of a number, divide by the denominator, then multiply by the numerator. 3/4 of 20: 20 ÷ 4 = 5, 5 × 3 = 15.", "If the question asks for “the rest”, subtract from the total at the end."],
    "p4-mixed": ["A mixed number has a whole number and a fraction. To change an improper fraction to a mixed number, divide: the quotient is the whole number and the remainder is the new numerator.", "To go back: whole × denominator + numerator."],
    "p4-dec": ["Line up the decimal points to add or subtract. To multiply, ignore the point, multiply, then put the point back with the same number of decimal places.", "0.7 + 0.45 = 1.15, not 0.52. Write 0.7 as 0.70 first."],
    "p4-round": ["Look at the digit to the right of the place you are rounding to. If it is 5 or more, round up; if it is 4 or less, round down.", "After rounding to the nearest 100, the tens and ones digits become 0."],
    "p4-ap": ["Area of a square = side × side. For an L-shape, find the big rectangle’s area and subtract the missing part, or split it into two rectangles.", "Find any missing side lengths before you start."],
    "p4-ang": ["A complete turn is 360°, a half turn is 180° and a quarter turn is 90°. Angles on a straight line add up to 180°.", "A right angle is exactly 90°."],
    "p5-ops": ["Work in this order: brackets first, then × and ÷ from left to right, then + and − from left to right.", "48 − 12 ÷ 4 is 45, not 9."],
    "p5-frac": ["To multiply fractions, multiply the numerators and multiply the denominators. To divide a fraction by a whole number, multiply the denominator by that number.", "Simplify before or after multiplying, and always give the simplest form."],
    "p5-dec": ["× 10, × 100 and × 1000 move the decimal point 1, 2 or 3 places to the right. ÷ moves it to the left.", "Count the zeros: 1000 has three zeros, so move three places."],
    "p5-pct": ["Percent means “out of 100”. 15% of 80 = 15/100 × 80 = 12. Discount: subtract it from the price. GST: add 9% (multiply by 1.09).", "Read carefully: is the question asking for the discount or the sale price?"],
    "p5-ratio": ["A ratio compares quantities. Simplify by dividing both numbers by the same factor. To share, find the value of 1 unit, then multiply.", "The order matters: boys : girls is not the same as girls : boys."],
    "p5-rate": ["A rate tells you how much for 1 unit, like pages per minute. Find the amount for 1 minute first, then multiply.", "Check the units: per minute and per hour are different."],
    "p5-tri": ["Area of a triangle = ½ × base × height. The height must be at right angles to the base.", "To find the height: area × 2 ÷ base."],
    "p5-vol": ["Volume of a cuboid = length × breadth × height. A cube has all edges equal, so volume = edge × edge × edge.", "1000 cm³ = 1 ℓ."],
    "p5-avg": ["Average = total ÷ number of items. If you know the average, the total = average × number of items.", "To find a missing number, find the total first, then subtract the numbers you know."],
    "p6-alg": ["A letter stands for an unknown number. To find the value, replace the letter with the number. Collect like terms: 3y + 2y = 5y.", "3y means 3 × y. When y = 4, 3y = 12, not 34."],
    "p6-pct": ["Percentage change = change ÷ original × 100%. To work backwards from a discount, find what 1% is worth, then 100%.", "Always divide by the original amount, not the new one."],
    "p6-circ": ["Circumference = 2 × π × radius (or π × diameter). Area = π × radius × radius. Take π as 3.14 unless the question says otherwise.", "The diameter is twice the radius. Check which one you are given."],
    "p6-speed": ["Distance = speed × time. Speed = distance ÷ time. Time = distance ÷ speed.", "Change minutes to hours (divide by 60) when the speed is in km/h."],
    "p6-frac": ["For “fraction of the remainder”, find what is left after each step, as a fraction of the whole. Then use the known amount to find the total.", "Draw a model and label each part as you go."],
  };
  /* ---------------- store: child profiles, coins, streaks, badges ---------------- */
  var KEY = "tt-practice";
  var today = function () { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); };
  var dayDiff = function (a, b) { return Math.round((new Date(b + "T12:00:00") - new Date(a + "T12:00:00")) / 864e5); };
  function blank(name) { return { name: name, avatar: "owl", owned: ["owl", "cat"], speed: {}, coins: 0, last: "", streak: 0, best: 0, badges: {}, daily: {}, dailyCount: 0, stats: {}, tot: { r: 0, n: 0 } }; }
  function loadAll() {
    var d; try { d = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { d = {}; }
    if (d.v !== 2) { var old = d, nd = { v: 2, cur: "k1", kids: { k1: blank("My child") } }; Object.keys(old).forEach(function (k) { if (/^p[3-6]-/.test(k)) { nd.kids.k1.stats[k] = old[k]; Object.keys(old[k]).forEach(function (t) { if (t !== "mixed") { nd.kids.k1.tot.r += old[k][t].r; nd.kids.k1.tot.n += old[k][t].n; } }); } }); d = nd; }
    if (!d.kids[d.cur]) d.cur = Object.keys(d.kids)[0];
    return d;
  }
  function saveAll(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  var DB = loadAll(); var kid = function () { return DB.kids[DB.cur]; };
  var BADGES = [["first", "First step", "Answer your first question"], ["ten", "Ten right", "Get 10 answers right"], ["fifty", "Fifty right", "Get 50 answers right"], ["century", "Century", "Answer 100 questions"], ["perfect", "Perfect set", "Score 10 out of 10"],
    ["streak3", "3-day streak", "Practise 3 days in a row"], ["streak7", "7-day streak", "Practise 7 days in a row"], ["level3", "Top level", "Reach level 3 in a Maths topic"], ["master", "Topic master", "Reach 80% mastery in a topic"], ["daily5", "Challenger", "Finish 5 daily challenges"], ["allsub", "All-rounder", "Practise Maths, Science and English"]];
  function award(k, id, out) { if (!k.badges[id]) { k.badges[id] = Date.now(); out.push(id); } }
  function checkBadges(k) {
    var out = []; if (k.tot.n >= 1) award(k, "first", out); if (k.tot.r >= 10) award(k, "ten", out); if (k.tot.r >= 50) award(k, "fifty", out); if (k.tot.n >= 100) award(k, "century", out);
    if (k.streak >= 3) award(k, "streak3", out); if (k.streak >= 7) award(k, "streak7", out); if (k.dailyCount >= 5) award(k, "daily5", out);
    var subs = {}; Object.keys(k.stats).forEach(function (ks) { subs[ks.split("-")[1]] = 1; Object.keys(k.stats[ks]).forEach(function (t) { var s = k.stats[ks][t]; if (s.lvl >= 3 && G[t]) award(k, "level3", out); if (mastery(t, s) >= 80) award(k, "master", out); }); });
    if (subs.maths && subs.science && subs.english) award(k, "allsub", out);
    return out;
  }
  function mastery(t, s) { if (!s || s.n < 3) return null; var h = s.h || [], acc = h.length ? h.reduce(function (a, b) { return a + b; }, 0) / h.length : s.r / s.n; var m = acc * 100; if (G[t] && !G[t].mcq && t.indexOf("en-") !== 0) m *= (0.5 + 0.25 * ((s.lvl || 1) - 1)); return Math.round(m); }
  function rec(sub, topic, ok, lvl) {
    var k = kid(), st = k.stats[sub] = k.stats[sub] || {}, t = st[topic] = st[topic] || { r: 0, n: 0, lvl: 1 };
    t.n++; if (ok) t.r++; if (lvl) t.lvl = lvl; t.h = (t.h || []).concat(ok ? 1 : 0).slice(-10); t.last = Date.now();
    k.tot.n++; if (ok) k.tot.r++;
    var d = today(); if (k.last !== d) { k.streak = k.last && dayDiff(k.last, d) === 1 ? k.streak + 1 : 1; k.best = Math.max(k.best, k.streak); k.last = d; }
    saveAll(DB);
  }
  function track(ev, p) { try { if (window.gtag) window.gtag("event", ev, p || {}); } catch (e) {} }
  var ICON = { coin: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#f2b705"/><circle cx="12" cy="12" r="6.5" fill="none" stroke="#fff6d6" stroke-width="1.6"/><path d="M12 8.5v7" stroke="#8a6400" stroke-width="2" stroke-linecap="round"/></svg>',
    fire: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-4 2-5 0 2 1 3 2 3 0-4 1-6 1-9z" fill="#ef6a2b"/></svg>',
    medal: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 2h3l1 5-3 1zM16 2h-3l-1 5 3 1z" fill="#1f3c88"/><circle cx="12" cy="15" r="7" fill="#f2b705"/><path d="m12 11 1.2 2.6 2.8.3-2.1 1.9.6 2.8L12 17.2l-2.5 1.4.6-2.8-2.1-1.9 2.8-.3z" fill="#fff"/></svg>' };


  /* ---------------- avatars (bought with coins) ---------------- */
  var AV = [["owl", "Owl", 0, "#8b5e34", "#e8d5b5"], ["cat", "Cat", 0, "#f2a541", "#fde7c4"], ["dog", "Dog", 50, "#a86b3c", "#f1dcc4"], ["rabbit", "Rabbit", 80, "#b9bcc6", "#f2f3f6"], ["penguin", "Penguin", 120, "#22283a", "#ffffff"], ["panda", "Panda", 160, "#ffffff", "#22283a"], ["fox", "Fox", 200, "#e5672a", "#ffffff"], ["bear", "Bear", 250, "#7a4a2a", "#d9b48f"], ["tiger", "Tiger", 300, "#f08a24", "#22283a"], ["koala", "Koala", 400, "#9aa0ad", "#e9ebf0"]];
  var AVBG = { owl: "#eaf0fb", cat: "#fff3d9", dog: "#f6efe6", rabbit: "#eef3fb", penguin: "#e3ecfa", panda: "#eaf5ec", fox: "#fff0e6", bear: "#f7efe6", tiger: "#fff4e0", koala: "#eef1f5" };
  function avatar(id, size) {
    var a = AV.filter(function (x) { return x[0] === id; })[0] || AV[0], c = a[3], c2 = a[4], e = '<circle cx="25" cy="33" r="3.2" fill="#1b2134"/><circle cx="39" cy="33" r="3.2" fill="#1b2134"/>', b = "";
    if (id === "cat" || id === "fox" || id === "tiger") b = '<path d="M14 24 18 9 28 19zM50 24 46 9 36 19z" fill="' + c + '"/><circle cx="32" cy="35" r="17" fill="' + c + '"/>' + (id === "fox" ? '<path d="M18 38q14 16 28 0q-6 10-14 10t-14-10z" fill="#fff"/>' : "") + (id === "tiger" ? '<path d="M32 18v6M24 20l2 5M40 20l-2 5M15 34h5M44 34h5" stroke="#22283a" stroke-width="2.4" stroke-linecap="round"/>' : "") + e + '<path d="M30 39h4l-2 2.5z" fill="#d1495b"/>';
    else if (id === "dog") b = '<circle cx="32" cy="35" r="17" fill="' + c + '"/><ellipse cx="15" cy="30" rx="5" ry="10" fill="#6b4226"/><ellipse cx="49" cy="30" rx="5" ry="10" fill="#6b4226"/><ellipse cx="32" cy="41" rx="8" ry="6" fill="' + c2 + '"/>' + e + '<ellipse cx="32" cy="39" rx="3" ry="2.2" fill="#1b2134"/>';
    else if (id === "rabbit") b = '<ellipse cx="25" cy="14" rx="4.5" ry="12" fill="' + c + '"/><ellipse cx="39" cy="14" rx="4.5" ry="12" fill="' + c + '"/><ellipse cx="25" cy="14" rx="2" ry="8" fill="#f3b6c2"/><ellipse cx="39" cy="14" rx="2" ry="8" fill="#f3b6c2"/><circle cx="32" cy="37" r="16" fill="' + c2 + '"/>' + e + '<path d="M30 41h4l-2 2z" fill="#d1495b"/>';
    else if (id === "penguin") b = '<circle cx="32" cy="35" r="18" fill="' + c + '"/><ellipse cx="32" cy="38" rx="12" ry="13" fill="#fff"/>' + e + '<path d="M28 40h8l-4 5z" fill="#f2a541"/>';
    else if (id === "panda" || id === "bear" || id === "koala") b = '<circle cx="18" cy="21" r="' + (id === "koala" ? 9 : 6) + '" fill="' + (id === "panda" ? "#22283a" : c) + '"/><circle cx="46" cy="21" r="' + (id === "koala" ? 9 : 6) + '" fill="' + (id === "panda" ? "#22283a" : c) + '"/><circle cx="32" cy="35" r="17" fill="' + (id === "panda" ? "#fff" : c) + '"/>' + (id === "panda" ? '<ellipse cx="25" cy="33" rx="5" ry="6" fill="#22283a"/><ellipse cx="39" cy="33" rx="5" ry="6" fill="#22283a"/><circle cx="25" cy="33" r="1.8" fill="#fff"/><circle cx="39" cy="33" r="1.8" fill="#fff"/>' : e) + (id === "bear" ? '<ellipse cx="32" cy="41" rx="7" ry="5" fill="' + c2 + '"/>' : "") + '<ellipse cx="32" cy="' + (id === "koala" ? 38 : 39) + '" rx="' + (id === "koala" ? 4 : 2.8) + '" ry="' + (id === "koala" ? 5 : 2.2) + '" fill="#1b2134"/>';
    else b = '<path d="M16 22 20 12 28 20zM48 22 44 12 36 20z" fill="' + c + '"/><circle cx="32" cy="35" r="17" fill="' + c + '"/><circle cx="25" cy="33" r="7" fill="#fff"/><circle cx="39" cy="33" r="7" fill="#fff"/>' + e + '<path d="M29 39h6l-3 4z" fill="#f2a541"/>';
    return '<svg class="ttp-av" viewBox="0 0 64 64" width="' + (size || 36) + '" height="' + (size || 36) + '" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="' + (AVBG[id] || "#eaf0fb") + '"/>' + b + "</svg>";
  }

  /* ---------------- sync across devices (optional code, stored by the site) ---------------- */
  var SYNC_KEY = "tt-sync", SYNC_URL = "/api/practice-sync";
  var syncCode = function () { try { return localStorage.getItem(SYNC_KEY) || ""; } catch (e) { return ""; } };
  function mergeDB(remote) {
    if (!remote || remote.v !== 2 || !remote.kids) return;
    Object.keys(remote.kids).forEach(function (id) { var r = remote.kids[id], l = DB.kids[id];
      if (!l) { DB.kids[id] = r; return; }
      var win = (r.tot && r.tot.n || 0) > (l.tot && l.tot.n || 0) ? r : l, lose = win === r ? l : r;
      Object.keys(lose.badges || {}).forEach(function (b) { if (!win.badges[b]) win.badges[b] = lose.badges[b]; });
      win.owned = (win.owned || []).concat((lose.owned || []).filter(function (x) { return (win.owned || []).indexOf(x) < 0; }));
      DB.kids[id] = win; });
    saveAll(DB);
  }
  function api(body) { return fetch(SYNC_URL, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }).then(function (r) { return r.json(); }); }
  function syncNow(cb) { var c = syncCode(); if (!c) return cb && cb(); api({ action: "get", code: c }).then(function (r) { if (r && r.data) mergeDB(r.data); return api({ action: "put", code: c, data: DB }); }).then(function () { cb && cb(true); }).catch(function () { cb && cb(false); }); }

  /* ---------------- UI ---------------- */
  Object.assign(LEARN, {
    "sci-animals": ["Scientists group animals by features they share: body covering, how they reproduce and how they breathe. Mammals have fur or hair and most give birth to young. Birds have feathers and lay eggs. Fish have scales and breathe with gills.", "Group by features you can observe, not by where an animal lives. A whale lives in water, but it is a mammal: it breathes with lungs and gives birth to its young."],
    "sci-materials": ["Every material has properties, such as strength, flexibility, hardness, whether it floats, absorbs water or lets light through. We choose a material because its properties suit the job: a raincoat must be waterproof, a window must be transparent.", "In your answer, name the property, not just the material. Write “it is waterproof”, not only “it is plastic”."],
    "sci-magnets": ["Magnets attract objects made of iron, steel, nickel and cobalt. Like poles repel and unlike poles attract. The magnetic force is strongest at the two poles.", "Not every metal is magnetic: aluminium, copper and brass are not attracted. Only repulsion proves that an object is a magnet."],
    "sci-matter": ["Matter is anything that has mass and takes up space. A solid has a definite shape and volume. A liquid has a definite volume but takes the shape of its container. A gas has no definite shape or volume and can be compressed.", "Air is matter too: it has mass and takes up space. Gases can be compressed, but solids and liquids cannot be compressed easily."],
    "sci-heat": ["Heat flows from a hotter object or place to a colder one, until both are at the same temperature. Good conductors of heat, such as metals, let heat flow through quickly. Poor conductors, such as plastic, wood and air, slow it down.", "Heat and temperature are different. A thermometer measures temperature. And an object gains or loses heat: it never gains “coldness”."],
    "sci-light": ["We see an object when light from it enters our eyes. Light travels in straight lines. An opaque object blocks light and forms a shadow. A transparent object lets most light pass through.", "The shadow forms on the side away from the light. Moving the light closer to the object makes the shadow bigger."],
    "sci-digest": ["Digestion breaks food down into simpler substances that the body can absorb. It starts in the mouth, continues in the stomach and is completed in the small intestine, where digested food is absorbed into the blood. The large intestine absorbs water.", "The gullet does not digest food: it only moves food to the stomach. Digested food is absorbed in the small intestine, not in the stomach."],
    "sci-cycles": ["Every living thing has a life cycle: it is born or hatches, grows, reproduces and dies. A butterfly has four stages: egg, larva, pupa and adult. A cockroach has three: egg, nymph and adult.", "A nymph looks like a small adult, but a larva does not. The pupa does not feed."],
    "sci-cells": ["The cell is the basic unit of life. Plant and animal cells both have a cell membrane, cytoplasm and a nucleus, which controls the cell's activities. Plant cells also have a cell wall, and the cells in green parts have chloroplasts.", "Not every plant cell has chloroplasts. Root cells have none, because they get no light."],
    "sci-systems": ["The body's systems work together. The respiratory system takes in oxygen and removes carbon dioxide. The circulatory system, the heart and blood vessels, carries oxygen and digested food to every part of the body.", "The heart pumps blood, it does not make oxygen. Blood picks up oxygen in the lungs and carries it to the cells."],
    "sci-elec": ["Electricity flows only in a closed circuit: a complete path from the battery, through the wires and components, and back. A switch opens or closes the circuit. Conductors such as metals let electricity flow. Insulators such as plastic and rubber do not.", "In a series circuit, if one bulb fuses, all the bulbs go out. Adding more batteries in series makes the bulbs brighter."],
    "sci-water": ["In the water cycle, heat from the Sun makes water evaporate into water vapour. The vapour rises, cools and condenses into tiny droplets that form clouds, and the water falls back as rain. Evaporation needs heat. Condensation happens when warm water vapour touches a cooler surface.", "Water vapour is invisible. The mist above hot water is made of tiny water droplets formed by condensation."],
    "sci-energy": ["Energy cannot be created or destroyed. It can only change from one form to another. Plants change light energy from the Sun into chemical potential energy in food. A moving object has kinetic energy, and a raised object has gravitational potential energy.", "Name every change in order, for example chemical potential energy to kinetic energy, then heat and sound. The Sun is the main source of energy on Earth."],
    "sci-forces": ["A force is a push or a pull. A force can move an object, stop it, change its speed or direction, or change its shape. Friction acts between two surfaces that touch and works against motion. Gravity pulls objects towards the Earth.", "Friction always acts in the direction opposite to the motion. Weight is the pull of gravity, measured in newtons, not in kilograms."],
    "sci-food": ["A food chain shows what eats what. The arrows show the direction in which energy flows, from the food to the eater. Every food chain starts with a plant, the producer, which makes its own food using light energy.", "Read the arrow as “is eaten by”. If one population in a food web falls, follow every arrow to see what happens to the others."],
    "sci-adapt": ["An adaptation is a feature or behaviour that helps a living thing survive in its environment: to find food, escape from predators, or cope with heat or cold. A polar bear has thick fur and a layer of fat to keep warm.", "Always link the feature to survival. Write “thick fur traps heat, so the bear keeps warm”, not only “it has thick fur”."],
    "en-past": ["Most verbs add -ed for the past tense: walk becomes walked. Irregular verbs change their form: go becomes went, bring becomes brought, send becomes sent. Words like yesterday, last week and ago tell you to use the past tense.", "Never add -ed to an irregular verb. “Brang” and “sended” are wrong. Learn the common irregular verbs by heart."],
    "en-plural": ["Most nouns add -s to make a plural. Nouns ending in s, x, ch or sh add -es, like boxes and churches. A consonant followed by y changes to -ies, like babies. Some plurals are irregular: child becomes children, tooth becomes teeth, mouse becomes mice.", "A vowel followed by y just adds -s: boys, keys. Some nouns stay the same: sheep, fish and deer."],
    "en-compare": ["Use -er or more to compare two things, and -est or most to compare three or more. Short words add -er and -est: tall, taller, tallest. Longer words use more and most: more beautiful, most beautiful.", "Never use both together: “more taller” is wrong. Remember the irregular ones: good, better, best, and bad, worse, worst."],
    "en-sva": ["The verb must agree with its subject. A singular subject takes a singular verb: the boy is, she runs. A plural subject takes a plural verb: the boys are, they run.", "Find the real subject. In “The box of pencils is on the desk”, the subject is box, so use is. Each and everyone are singular."],
    "en-spell": ["Break a long word into parts and say each one: en, vi, ron, ment. Learn the common patterns, such as doubling the last letter before -ing in short words: run, running.", "Watch out for silent letters, as in knife and Wednesday, and letters that are easy to swap, like ie and ei."],
    "en-syn": ["Words with similar meanings are called synonyms, like brave and courageous. Read the whole sentence and choose the word that matches its meaning.", "Try the word in the sentence before you choose. Two words can be similar but still not fit the same sentence."],
    "en-conj": ["Joining words link two ideas. And adds an idea. But and although show a contrast. Because and so show a cause and its effect. Unless means if not.", "Never use although and but in the same sentence. Read both parts first, then decide how the two ideas are linked."]
  });
  window.TTP_TEST = { G: G, MATHS: MATHS, SCI: SCI, ZH: ZH, setZ: function (l) { ZLV = l; }, LEARN: LEARN, check: check, showAns: showAns, avatar: avatar };
  var root = document.getElementById("ttp"); if (!root) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function shuffle(a) { return shuffleA(a); }
  var SPK = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  /* ---------- voices: a real Mandarin voice for Chinese (never Cantonese), a British/Singapore voice for English ---------- */
  var VO = { zh: null, en: null };
  /* Novelty and robotic voices (Apple Eloquence and effects voices) mispronounce Mandarin badly, so they are never picked if anything better exists */
  var NOVEL = /^(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|junior|ralph|kathy|fred)\b/i;
  function pickVoices() { var s = window.speechSynthesis; if (!s) return; var vs = s.getVoices() || []; if (!vs.length) return;
    var nl = function (v) { return String(v.lang || "").toLowerCase().replace(/_/g, "-"); };
    var zh = vs.filter(function (v) { var l = nl(v); return /^(zh|cmn)/.test(l) && !/hk|yue|mo\b/.test(l) && !/cantonese|粤|粵|廣東|广东|sin-ji|sinji|hiugaai|hiumaan|wanlung/i.test(v.name); });
    var zs = function (v) { var l = nl(v), n = v.name, x = 0; if (/cn|hans|sg|cmn/.test(l)) x += 20; if (/tw|hant/.test(l)) x += 6;
      if (/tingting|ting-ting|xiaoxiao|xiaoyi|普通话/i.test(n)) x += 10; if (/yunxi|yunjian|yu-shu|li-mu|lili|lanlan|google/i.test(n)) x += 8; if (/natural|premium|enhanced|neural|online/i.test(n)) x += 6; if (/huihui|kangkang|yaoyao/i.test(n)) x += 2; if (NOVEL.test(n)) x -= 40; return x; };
    VO.zh = zh.sort(function (a, b) { return zs(b) - zs(a); })[0] || null;
    var en = vs.filter(function (v) { return /^en/.test(nl(v)); });
    var es = function (v) { var l = nl(v), n = v.name, x = 0; if (/en-gb|en-sg/.test(l)) x += 10; if (/en-au|en-ie|en-nz/.test(l)) x += 6; if (/en-us/.test(l)) x += 3; if (/natural|premium|enhanced|neural|online|google/i.test(n)) x += 5; if (/^daniel\b/i.test(n)) x += 2; if (/^(daniel|serena|kate|martha|arthur|libby|sonia|ryan)\b/i.test(n)) x += 4; if (NOVEL.test(n)) x -= 40; return x; };
    VO.en = en.sort(function (a, b) { return es(b) - es(a); })[0] || null; }
  try { pickVoices(); if (window.speechSynthesis) window.speechSynthesis.addEventListener("voiceschanged", pickVoices); } catch (e) {}
  var HAN = /[\u3400-\u9fff\uf900-\ufaff]/;
  /* Split text into Chinese and English parts so each is read by the right voice; pinyin is skipped (a voice cannot read tone marks well). */
  function chunks(t) { t = t.replace(/[（(][ \t\u00a0\u3000_]*[）)]/g, "，").replace(/_{2,}/g, "，").replace(/[ \t\u00a0]+/g, " ").replace(/\s*\n\s*/g, "\n").trim();
    var out = [], re = /([\u3400-\u9fff\uf900-\ufaff][\u3400-\u9fff\uf900-\ufaff\u3000-\u303f\uff00-\uffef“”‘’·\s\d]*)/g, last = 0, m;
    var push = function (txt, lang) { txt = txt.trim(); if (!txt) return; if (lang === "en") { txt = txt.replace(/\s+/g, " ").replace(/\S*[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]\S*/gi, "").replace(/[“”"()（）]/g, " ").replace(/\s+/g, " ").trim(); if (!/[a-z0-9]/i.test(txt)) return; }
      if (lang === "zh") txt.split(/(?<=[。！？])|\n/).forEach(function (x) { if (x.trim()) out.push([x.trim(), "zh"]); }); else out.push([txt, lang]); };
    while ((m = re.exec(t))) { push(t.slice(last, m.index), "en"); push(m[1], "zh"); last = re.lastIndex; } push(t.slice(last), "en"); return out; }
  function sayParts(parts, opts) { var s = window.speechSynthesis; if (!s) return false; opts = opts || {}; s.cancel(); pickVoices(); var n = 0;
    parts.forEach(function (p, i) { var zh = p[1] === "zh"; if (zh && !VO.zh) return; var u = new SpeechSynthesisUtterance(p[0]); u.lang = zh ? (VO.zh ? VO.zh.lang : "zh-CN") : (VO.en ? VO.en.lang : "en-GB"); var v = zh ? VO.zh : VO.en; if (v) u.voice = v; u.rate = zh ? .88 : (opts.rate || .93); u.pitch = 1;
      if (i === parts.length - 1 && opts.onend) u.onend = opts.onend; s.speak(u); n++; }); return n > 0; }
  function speakTip(btn) { var m = document.createElement("div"); m.className = "ttp-tip"; m.innerHTML = "<b>No Mandarin voice on this device.</b> To hear Chinese read aloud, add one: on iPad or iPhone, go to <b>Settings › Accessibility › Spoken Content › Voices › Chinese</b> and download a Mandarin (China mainland) voice. On Windows, add the Chinese (Simplified) language pack. Then reload this page.";
    var old = root.querySelector(".ttp-tip"); if (old) old.remove(); (btn && btn.closest(".ttp-card") || root).appendChild(m); }
  function speak(el, btn) { try { var s = window.speechSynthesis; if (!s) return; var c = el.cloneNode(true); [].forEach.call(c.querySelectorAll(".fr"), function (f) { f.textContent = " " + f.children[0].textContent + " over " + f.children[1].textContent + " "; }); [].forEach.call(c.querySelectorAll("svg,table,.ttp-py"), function (x) { x.remove(); });
    [].forEach.call(c.querySelectorAll("h1,h2,h3,h4,h5,p,li,div,br"), function (x) { x.appendChild(document.createTextNode("\n")); });
    var txt = c.textContent.replace(/_{3,}/g, " blank "), zh = HAN.test(txt);
    if (zh) { pickVoices(); if (!VO.zh) { s.cancel(); return speakTip(btn); } return sayParts(chunks(txt)); }
    sayParts([[txt.replace(/\s+/g, " ").trim(), "en"]]); } catch (e) {} }
  function profileBar(onChange) {
    var k = kid(), streakLive = k.last && dayDiff(k.last, today()) <= 1 ? k.streak : 0;
    var opts = Object.keys(DB.kids).map(function (id) { return '<option value="' + id + '"' + (id === DB.cur ? " selected" : "") + ">" + esc(DB.kids[id].name) + "</option>"; }).join("") + '<option value="__add">+ Add a child</option><option value="__ren">Rename this child</option>';
    var h = '<div class="ttp-dash">' + avatar(k.avatar || "owl", 40) + '<label class="ttp-who"><select class="ttp-kid" aria-label="Who is practising">' + opts + "</select></label>" +
      '<span class="ttp-stat" title="Coins">' + ICON.coin + "<b>" + k.coins + "</b> coins</span>" +
      '<span class="ttp-stat" title="Days in a row">' + ICON.fire + "<b>" + streakLive + "</b>-day streak</span>" +
      '<span class="ttp-stat" title="Badges">' + ICON.medal + "<b>" + Object.keys(k.badges).length + "</b>/" + BADGES.length + " badges</span>" +
      '<span class="ttp-links"><button class="ttp-lk" data-go="shop">Avatar shop</button><button class="ttp-lk" data-go="sync">' + (syncCode() ? "Synced ✓" : "Sync devices") + "</button></span></div>";
    setTimeout(function () { var sel = root.querySelector(".ttp-kid"); if (!sel) return; sel.onchange = function () {
      var v = sel.value; if (v === "__add") { var n = (window.prompt("Child's name (first name or nickname only)") || "").trim().slice(0, 20); if (n) { var id = "k" + Date.now(); DB.kids[id] = blank(n); DB.cur = id; } }
      else if (v === "__ren") { var r = (window.prompt("New name", kid().name) || "").trim().slice(0, 20); if (r) kid().name = r; } else DB.cur = v;
      saveAll(DB); onChange(); };
      [].forEach.call(root.querySelectorAll(".ttp-lk"), function (b) { b.onclick = function () { b.dataset.go === "shop" ? shop(onChange) : syncPanel(onChange); }; }); }, 0);
    return h;
  }
  function shop(back) {
    var k = kid(); k.owned = k.owned || ["owl", "cat"];
    root.innerHTML = profileBar(back) + '<div class="ttp-card"><h2>Avatar shop</h2><p class="ttp-sum">Spend coins on a new avatar. You earn coins for every right answer.</p><div class="ttp-shop">' + AV.map(function (a) { var own = k.owned.indexOf(a[0]) >= 0, on = (k.avatar || "owl") === a[0];
      return '<div class="ttp-item' + (on ? " on" : "") + '">' + avatar(a[0], 72) + "<b>" + a[1] + "</b>" + (on ? '<span class="ttp-tag">Using</span>' : own ? '<button data-use="' + a[0] + '">Use</button>' : '<button data-buy="' + a[0] + '"' + (k.coins < a[2] ? " disabled" : "") + ">" + ICON.coin + " " + a[2] + "</button>") + "</div>"; }).join("") + '</div><div class="ttp-act"><button class="ttp-back">Back</button></div></div>';
    [].forEach.call(root.querySelectorAll("[data-buy]"), function (b) { b.onclick = function () { var a = AV.filter(function (x) { return x[0] === b.dataset.buy; })[0]; if (k.coins < a[2]) return; k.coins -= a[2]; k.owned.push(a[0]); k.avatar = a[0]; saveAll(DB); track("ttp_buy", { item: a[0] }); syncNow(); shop(back); }; });
    [].forEach.call(root.querySelectorAll("[data-use]"), function (b) { b.onclick = function () { k.avatar = b.dataset.use; saveAll(DB); shop(back); }; });
    root.querySelector(".ttp-back").onclick = back;
  }
  function syncPanel(back) {
    var c = syncCode();
    root.innerHTML = profileBar(back) + '<div class="ttp-card"><h2>Use on more than one device</h2>' + (c ? '<p>This device is synced. Your code is:</p><p class="ttp-code">' + c + '</p><p class="ttp-sum">Enter this code on another phone, tablet or computer to see the same children, coins and progress. Keep it private, like a password.</p><div class="ttp-act"><button class="ttp-sn">Sync now</button> <button class="ttp-off">Stop syncing on this device</button> <button class="ttp-back">Back</button></div>'
      : '<p>Get a code to keep progress on more than one device, such as a phone and an iPad. No email or sign-up needed.</p><div class="ttp-act"><button class="ttp-new">Get a sync code</button></div><p style="margin-top:18px"><b>Already have a code?</b></p><input class="ttp-in" maxlength="9" placeholder="ABCD-2345" style="text-transform:uppercase;max-width:220px"> <div class="ttp-act"><button class="ttp-join">Connect this device</button> <button class="ttp-back">Back</button></div>') + '<p class="ttp-msg ttp-sum"></p></div>';
    var msg = root.querySelector(".ttp-msg"), q = function (s) { return root.querySelector(s); };
    q(".ttp-back").onclick = back;
    if (q(".ttp-new")) q(".ttp-new").onclick = function () { msg.textContent = "Creating your code…"; api({ action: "create", data: DB }).then(function (r) { if (!r.code) throw 0; localStorage.setItem(SYNC_KEY, r.code); track("ttp_sync_on"); syncPanel(back); }).catch(function () { msg.textContent = "Sorry, that did not work. Please check your internet connection and try again."; }); };
    if (q(".ttp-join")) q(".ttp-join").onclick = function () { var v = q(".ttp-in").value.trim().toUpperCase().replace(/[^A-Z0-9]/g, ""); if (v.length !== 8) { msg.textContent = "The code has 8 letters and numbers."; return; } v = v.slice(0, 4) + "-" + v.slice(4); msg.textContent = "Connecting…";
      api({ action: "get", code: v }).then(function (r) { if (!r || !r.data) { msg.textContent = "We could not find that code. Please check it and try again."; return; } localStorage.setItem(SYNC_KEY, v); mergeDB(r.data); return api({ action: "put", code: v, data: DB }).then(function () { track("ttp_sync_join"); syncPanel(back); }); }).catch(function () { msg.textContent = "Sorry, that did not work. Please try again."; }); };
    if (q(".ttp-sn")) q(".ttp-sn").onclick = function () { msg.textContent = "Syncing…"; syncNow(function (ok) { msg.textContent = ok ? "Up to date." : "Could not sync. Please check your internet connection."; }); };
    if (q(".ttp-off")) q(".ttp-off").onclick = function () { localStorage.removeItem(SYNC_KEY); syncPanel(back); };
  }
  if (root.dataset.mode === "report") { syncNow(function () { report(root); }); return report(root); }
  var LV = root.dataset.level, SUB = root.dataset.subject, KEYSUB = LV + "-" + SUB;
  var BANK = window.TTP_BANK || [];
  var topics = [];
  ZLV = LV;
  if (SUB === "chinese") { ZH[LV].forEach(function (k) { topics.push({ id: k, name: G[k].name, gen: true, eng: true }); }); if (BANK.length) topics.push({ id: "zh-lu", name: "语文应用 Exam-style questions", items: BANK }); }
  else if (SUB === "maths") { MATHS[LV].forEach(function (k) { topics.push({ id: k, name: G[k].name, gen: true }); }); if (BANK.length) topics.push({ id: "paper", name: "Exam-style MCQ", items: BANK }); }
  else { var MAPT = { "sci-animals": /animal|insect/i, "sci-materials": /material|absorb/i, "sci-magnets": /magnet/i, "sci-matter": /matter/i, "sci-heat": /heat|conductors of heat|expansion/i, "sci-light": /light|shadow/i, "sci-digest": /digest/i, "sci-cycles": /life cycle|germination/i, "sci-cells": /cell/i, "sci-systems": /respirat|circulat|transport|system/i, "sci-elec": /electric|circuit|conductor/i, "sci-water": /water|evaporat|condens/i, "sci-energy": /energy/i, "sci-forces": /force|friction|gravity/i, "sci-food": /food chain|food web/i, "sci-adapt": /adapt/i };
    var gens = SUB === "science" ? SCI[LV].map(function (k) { return { id: k, name: G[k].name, gen: true, eng: true, items: [] }; }) : [];
    var by = {}; BANK.forEach(function (q) { var t = q.topic.split(":")[0].trim(), home2 = gens.filter(function (g) { return MAPT[g.id] && MAPT[g.id].test(t); })[0]; if (home2) home2.items.push(q); else (by[t] = by[t] || []).push(q); });
    gens.forEach(function (g) { if (!g.items.length) delete g.items; topics.push(g); });
    Object.keys(by).forEach(function (t) { topics.push({ id: t, name: t, items: by[t] }); });
    if (SUB === "english") Object.keys(EG).forEach(function (k) { topics.push({ id: k, name: EG[k].name, gen: true, eng: true }); }); }
  var S = null, TIMER = null;
  function statsOf(id) { var s = kid().stats[KEYSUB]; return s && s[id]; }

  /* ---------------- mistakes review (spaced: 1, 3, then 7 days) ---------------- */
  var addDays = function (d, n) { var x = new Date(d + "T12:00:00"); x.setDate(x.getDate() + n); return x.getFullYear() + "-" + ("0" + (x.getMonth() + 1)).slice(-2) + "-" + ("0" + x.getDate()).slice(-2); };
  function mlist() { var k = kid(); k.mistakes = k.mistakes || {}; return k.mistakes[KEYSUB] = k.mistakes[KEYSUB] || []; }
  function serial(q) { if (q.item) { if (q.item.k === "syn") return null; var c = {}; Object.keys(q.item).forEach(function (x) { c[x] = q.item[x]; }); return c; } return { k: "gen", t: q.g.t, a: q.g.a, w: q.g.w }; }
  function noteMistake(q) { var s = serial(q); if (!s) return; var L = mlist(), key = s.t + "|" + (s.o ? s.o.join() : "");
    if (L.some(function (m) { return m.key === key; })) return; L.push({ id: "m" + Date.now() + Math.floor(Math.random() * 1e4), key: key, tid: q.tp.id, tname: q.tp.name, q: s, box: 0, due: addDays(today(), 1) });
    while (L.length > 80) L.shift(); saveAll(DB); }
  function updateMistake(id, ok) { var L = mlist(), i = L.map(function (m) { return m.id; }).indexOf(id); if (i < 0) return; var m = L[i];
    if (ok) { m.box++; if (m.box >= 3) L.splice(i, 1); else m.due = addDays(today(), m.box === 1 ? 3 : 7); } else { m.box = 0; m.due = addDays(today(), 1); } saveAll(DB); }
  function dueMistakes() { var t = today(); return mlist().filter(function (m) { return m.due <= t; }); }
  function reviewStart(all) { var L = (all ? mlist().slice().sort(function (a, b) { return a.due < b.due ? -1 : 1; }) : dueMistakes()).slice(0, 10); if (!L.length) return home();
    S = { t: { id: "review", name: "Review my mistakes", review: true }, qs: L.map(function (m) { var tp = topics.filter(function (x) { return x.id === m.tid; })[0] || { id: m.tid, name: m.tname, gen: m.q.k === "gen", eng: true };
      return m.q.k === "gen" ? { tp: { id: tp.id, name: tp.name, gen: true, eng: true }, g0: { t: m.q.t, a: m.q.a, w: m.q.w }, mid: m.id } : { tp: tp, item: m.q, mid: m.id }; }), i: 0, right: 0, coins: 0, lv: {}, streak: {}, run: 0 };
    track("ttp_review_start", { level: LV, subject: SUB, n: L.length }); ask(); }

  /* ---------------- timed tests: mock test (20 mixed, 30 min) and Booklet A online (paper MCQs) ---------------- */
  var E = null;
  function paperItems() { return BANK.filter(function (q) { return q.k === "mcq"; }); }
  function examStart(kind) {
    var qs = [];
    if (kind === "paper") qs = paperItems().map(function (it) { return { tp: topicOfItem(it), item: it }; });
    else { var pool = shuffle(topics.filter(function (x) { return !x.mixed; })), n = 20; for (var i = 0; qs.length < n && i < 200; i++) { var tp = pool[i % pool.length];
      if (tp.gen && (!tp.items || Math.random() < .6)) { var g = G[tp.id].g(R(1, 3)); qs.push(g.k === "mcq" ? { tp: tp, item: { k: "mcq", t: g.t, o: g.o, a: g.a, w: g.w } } : { tp: tp, g: g }); }
      else if (tp.items) { var it = P(tp.items); if (it.k !== "syn") qs.push({ tp: tp, item: it }); } } }
    var mins = kind === "paper" ? Math.ceil(qs.length * 1.5) : 30;
    E = { kind: kind, qs: qs, ans: [], i: 0, start: Date.now(), end: Date.now() + mins * 60000, mins: mins };
    track("ttp_exam_start", { level: LV, subject: SUB, kind: kind }); examRender();
    clearInterval(TIMER); TIMER = setInterval(function () { var left = Math.max(0, E.end - Date.now()), el = root.querySelector(".ttp-clock"); if (el) { el.textContent = Math.floor(left / 60000) + ":" + ("0" + Math.floor(left / 1000) % 60).slice(-2); el.classList.toggle("low", left < 120000); } if (!left) { clearInterval(TIMER); examSubmit(); } }, 500);
  }
  function topicOfItem(it) { var t = topics.filter(function (x) { return x.items && x.items.indexOf(it) >= 0; })[0]; return t || { id: "paper", name: "Exam-style MCQ" }; }
  function qHtml(q) { var it = q.item; if (!it) return q.g.t; var h = it.k === "fix" ? it.t + '<div class="ttp-ctx">' + it.ctx + "</div>" : it.t; return h + (it.fig ? '<div class="ttp-fig">' + it.fig + "</div>" : ""); }
  function examRender() {
    var q = E.qs[E.i], a = E.ans[E.i], body;
    if (q.item && q.item.k === "mcq") body = '<div class="ttp-opts">' + q.item.o.map(function (o, k) { return '<button class="ttp-opt' + (a === k ? " sel" : "") + '" data-k="' + k + '"><span>' + (k + 1) + "</span>" + o + "</button>"; }).join("") + "</div>";
    else body = '<input class="ttp-in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Your answer" value="' + esc(a == null ? "" : a) + '">' + (q.g && q.g.a.type === "frac" ? '<p class="ttp-hint">Type fractions like 3/4 and mixed numbers like 1 2/3.</p>' : "");
    var left = Math.max(0, E.end - Date.now());
    root.innerHTML = '<div class="ttp-card ttp-exam"><div class="ttp-top"><span>' + (E.kind === "paper" ? "Booklet A online" : "Mock test") + " · Question " + (E.i + 1) + " of " + E.qs.length + '</span><span class="ttp-clock">' + Math.floor(left / 60000) + ":" + ("0" + Math.floor(left / 1000) % 60).slice(-2) + "</span></div>" +
      '<div class="ttp-grid">' + E.qs.map(function (_, k) { return '<button class="' + (k === E.i ? "cur " : "") + (E.ans[k] != null && E.ans[k] !== "" ? "done" : "") + '" data-j="' + k + '">' + (k + 1) + "</button>"; }).join("") + "</div>" +
      '<div class="ttp-q">' + qHtml(q) + "</div>" + body + '<div class="ttp-act"><button class="ttp-skip ttp-prev"' + (E.i ? "" : " disabled") + '>Previous</button> <button class="ttp-go ttp-next">' + (E.i + 1 < E.qs.length ? "Next" : "Review and submit") + '</button> <button class="ttp-sub">Submit test</button></div><p class="ttp-note">Answers are marked when you submit. You can go back and change them before then.</p></div>';
    var inp = root.querySelector(".ttp-in"); if (inp) { inp.oninput = function () { E.ans[E.i] = inp.value; }; inp.focus({ preventScroll: true }); inp.onkeydown = function (e) { if (e.key === "Enter") root.querySelector(".ttp-next").click(); }; }
    [].forEach.call(root.querySelectorAll(".ttp-opt"), function (b) { b.onclick = function () { E.ans[E.i] = +b.dataset.k; [].forEach.call(root.querySelectorAll(".ttp-opt"), function (x) { x.classList.toggle("sel", x === b); }); var g = root.querySelector('.ttp-grid [data-j="' + E.i + '"]'); if (g) g.classList.add("done"); }; });
    [].forEach.call(root.querySelectorAll(".ttp-grid button"), function (b) { b.onclick = function () { E.i = +b.dataset.j; examRender(); }; });
    root.querySelector(".ttp-prev").onclick = function () { if (E.i) { E.i--; examRender(); } };
    root.querySelector(".ttp-next").onclick = function () { if (E.i + 1 < E.qs.length) { E.i++; examRender(); } else root.querySelector(".ttp-sub").click(); };
    root.querySelector(".ttp-sub").onclick = function () { var un = E.qs.filter(function (_, k) { return E.ans[k] == null || E.ans[k] === ""; }).length; if (un && !window.confirm(un + " question" + (un > 1 ? "s are" : " is") + " not answered. Submit anyway?")) return; clearInterval(TIMER); examSubmit(); };
  }
  function examSubmit() {
    var k = kid(), right = 0, rows = [];
    E.qs.forEach(function (q, i) { var a = E.ans[i], ok = false, yours = "—", corr, sol;
      if (q.item && q.item.k === "mcq") { ok = a === q.item.a; yours = a == null ? "—" : "(" + (a + 1) + ") " + q.item.o[a]; corr = "(" + (q.item.a + 1) + ") " + q.item.o[q.item.a]; sol = q.item.w || ""; }
      else if (q.item) { ok = a != null && q.item.ans.some(function (x) { return x.toLowerCase() === String(a).trim().toLowerCase(); }); yours = a || "—"; corr = esc(q.item.ans.join(" / ")); sol = q.item.w || ""; }
      else { ok = a != null && a !== "" && check(q.g.a, a).ok; yours = a || "—"; corr = showAns(q.g.a); sol = q.g.w; }
      if (ok) right++; rec(KEYSUB, q.tp.id, ok); if (!ok) noteMistake(q);
      rows.push('<details class="ttp-res ' + (ok ? "ok" : "bad") + '"><summary><b>' + (i + 1) + ".</b> " + (ok ? "Correct" : "Wrong") + "</summary>" + '<div class="ttp-q">' + qHtml(q) + "</div><p><b>Your answer:</b> " + (q.item && q.item.k === "mcq" ? yours : esc(yours)) + "<br><b>Correct answer:</b> " + corr + "</p>" + (sol ? '<p class="ttp-sol">' + sol + "</p>" : "") + "</details>"); });
    var n = E.qs.length, pct = Math.round(100 * right / n), used = Math.min(E.mins * 60, Math.round((Date.now() - E.start) / 1000)), c = right * 5; k.coins += c;
    k.exams = k.exams || {}; (k.exams[KEYSUB] = k.exams[KEYSUB] || []).push({ d: today(), s: right, n: n, k: E.kind, t: used }); if (k.exams[KEYSUB].length > 10) k.exams[KEYSUB].shift();
    var nb = checkBadges(k); saveAll(DB); syncNow(); track("ttp_exam_done", { level: LV, subject: SUB, kind: E.kind, score: pct });
    root.innerHTML = profileBar(home) + '<div class="ttp-card ttp-end"><p class="ttp-sum">' + (E.kind === "paper" ? "Booklet A online" : "Mock test") + "</p><h2>" + right + " out of " + n + " (" + pct + "%)</h2><p>Time used: " + Math.floor(used / 60) + " min " + used % 60 + " s of " + E.mins + ' min</p><p class="ttp-earn">' + ICON.coin + " +" + c + " coins</p><p>" + (right < n ? "Wrong answers have been added to <b>Review my mistakes</b>." : "Full marks!") + '</p><div class="ttp-act"><button class="ttp-back">Back to topics</button></div></div><div class="ttp-card"><h2 class="ttp-h">Check every answer</h2>' + rows.join("") + "</div>";
    root.querySelector(".ttp-back").onclick = home; E = null; toTop();
  }

  /* ---------------- animated lesson player (narrated, plays like a video) ---------------- */
  function sayText(html) { var d = document.createElement("div"); d.innerHTML = html; [].forEach.call(d.querySelectorAll(".fr"), function (f) { f.textContent = " " + f.children[0].textContent + " over " + f.children[1].textContent + " "; }); [].forEach.call(d.querySelectorAll("svg"), function (x) { x.remove(); });
    return d.textContent.replace(/×/g, " times ").replace(/÷/g, " divided by ").replace(/ − /g, " minus ").replace(/=/g, " equals ").replace(/cm²/g, " square centimetres").replace(/m²/g, " square metres").replace(/cm³/g, " cubic centimetres").replace(/\s+/g, " ").trim(); }
  var VIZ = {
    frac: function () { return { say: "Here is one whole, cut into 8 equal parts. We shade 3 parts. That is three eighths. Now look: 3 eighths is the same as 6 sixteenths, because we cut every part into 2.", html: '<svg viewBox="0 0 400 140" class="vz"><g class="vz-bar">' + Array.from({ length: 8 }, function (_, i) { return '<rect x="' + (10 + i * 47.5) + '" y="20" width="47.5" height="44" class="vz-cell' + (i < 3 ? " vz-on" : "") + '" style="transition-delay:' + (0.4 + i * 0.25) + 's"/>'; }).join("") + '</g><g>' + Array.from({ length: 16 }, function (_, i) { return '<rect x="' + (10 + i * 23.75) + '" y="84" width="23.75" height="44" class="vz-cell' + (i < 6 ? " vz-on" : "") + '" style="transition-delay:' + (3 + i * 0.15) + 's"/>'; }).join("") + '</g><text x="200" y="14" text-anchor="middle" class="vz-t">3/8 = 6/16</text></svg>' }; },
    set: function () { return { say: "Find three quarters of 12. Put the 12 dots into 4 equal groups. Each group has 3. Three groups make 9. So three quarters of 12 is 9.", html: '<svg viewBox="0 0 400 130" class="vz">' + Array.from({ length: 12 }, function (_, i) { var g = Math.floor(i / 3), x = 30 + g * 95 + (i % 3) * 22; return '<circle cx="' + x + '" cy="60" r="9" class="vz-dot' + (g < 3 ? " vz-on" : "") + '" style="transition-delay:' + (1.5 + g * 0.8) + 's"/>'; }).join("") + [0, 1, 2, 3].map(function (g) { return '<rect x="' + (16 + g * 95) + '" y="40" width="72" height="40" rx="10" class="vz-box" style="transition-delay:' + (0.4 + g * 0.3) + 's"/>'; }).join("") + '<text x="200" y="118" text-anchor="middle" class="vz-t">3/4 of 12 = 9</text></svg>' }; },
    ratio: function () { return { say: "Ali and Ben share 50 dollars in the ratio 2 to 3. Draw 2 units for Ali and 3 units for Ben. 5 units are 50 dollars, so 1 unit is 10 dollars. Ben gets 3 units, which is 30 dollars.", html: '<svg viewBox="0 0 400 150" class="vz"><text x="10" y="42" class="vz-t">Ali</text><text x="10" y="96" class="vz-t">Ben</text>' + [0, 1].map(function (i) { return '<rect x="' + (60 + i * 60) + '" y="20" width="60" height="34" class="vz-cell vz-on" style="transition-delay:' + (0.5 + i * 0.4) + 's"/>'; }).join("") + [0, 1, 2].map(function (i) { return '<rect x="' + (60 + i * 60) + '" y="74" width="60" height="34" class="vz-cell vz-on2" style="transition-delay:' + (1.6 + i * 0.4) + 's"/>'; }).join("") + '<text x="390" y="96" text-anchor="end" class="vz-t vz-late" style="transition-delay:5s">$30</text><text x="200" y="140" text-anchor="middle" class="vz-t vz-late" style="transition-delay:3.5s">5 units = $50 → 1 unit = $10</text></svg>' }; },
    area: function () { return { say: "A rectangle is 5 centimetres long and 3 centimetres wide. Count the squares: 3 rows of 5. That is 15 squares. Area equals length times breadth: 5 times 3 equals 15 square centimetres.", html: '<svg viewBox="0 0 400 150" class="vz">' + Array.from({ length: 15 }, function (_, i) { return '<rect x="' + (100 + (i % 5) * 40) + '" y="' + (12 + Math.floor(i / 5) * 40) + '" width="40" height="40" class="vz-cell vz-on" style="transition-delay:' + (0.6 + i * 0.22) + 's"/>'; }).join("") + '<text x="200" y="146" text-anchor="middle" class="vz-t">5 × 3 = 15 cm²</text></svg>' }; },
    tri: function () { return { say: "A triangle with base 6 and height 4 fits inside a 6 by 4 rectangle. The rectangle's area is 24. The triangle is exactly half of it, so its area is half of 6 times 4, which is 12 square centimetres.", html: '<svg viewBox="0 0 400 150" class="vz"><rect x="110" y="15" width="180" height="120" class="vz-cell vz-on3" style="transition-delay:.4s"/><polygon points="110,135 290,135 200,15" class="vz-tri" style="transition-delay:2s"/><text x="200" y="148" text-anchor="middle" class="vz-t">½ × 6 × 4 = 12 cm²</text></svg>' }; },
    pct: function () { return { say: "Percent means out of 100. This grid has 100 squares. Shading 15 squares shows 15 percent. 15 percent of 80 is 15 hundredths of 80, which is 12.", html: '<svg viewBox="0 0 400 210" class="vz">' + Array.from({ length: 100 }, function (_, i) { return '<rect x="' + (110 + (i % 10) * 18) + '" y="' + (5 + Math.floor(i / 10) * 18) + '" width="17" height="17" class="vz-cell' + (i < 15 ? " vz-on" : "") + '" style="transition-delay:' + (i < 15 ? 0.8 + i * 0.12 : 0) + 's"/>'; }).join("") + '<text x="200" y="205" text-anchor="middle" class="vz-t">15% of 80 = 15/100 × 80 = 12</text></svg>' }; },
  };
  var VIZOF = { "p3-frac": "frac", "p5-frac": "frac", "p4-fset": "set", "p6-frac": "set", "p5-ratio": "ratio", "p3-area": "area", "p4-ap": "area", "p5-tri": "tri", "p5-pct": "pct", "p6-pct": "pct" };
  function player(t, back) {
    var L = LEARN[t.id], ex = G[t.id].g(1), steps = String(ex.w).split(/;\s*/), sc = [];
    sc.push({ h: '<p class="pl-big">' + L[0] + "</p>", s: L[0], title: t.name });
    if (VIZOF[t.id]) { var v = VIZ[VIZOF[t.id]](); sc.push({ h: v.html, s: v.say, title: "See it" }); }
    var mc = ex.k === "mcq", qh = '<div class="pl-q">' + exQ(ex) + "</div>";
    sc.push({ h: qh, s: "Let's try one. " + sayText(ex.t) + (mc ? " Is it: " + ex.o.map(sayText).join("; or ") + "?" : ""), title: "Worked example" });
    steps.forEach(function (st, i) { sc.push({ h: (mc ? "" : '<p class="pl-q">' + ex.t + "</p>") + '<ol class="pl-steps">' + steps.slice(0, i + 1).map(function (x, j) { return "<li" + (j === i ? ' class="new"' : "") + ">" + x + "</li>"; }).join("") + "</ol>", s: (i ? "Next, " : "First, ") + sayText(st), title: "Step " + (i + 1) }); });
    sc.push({ h: (mc ? '<div class="pl-q">' + exQ(ex, true) + "</div>" : '<p class="pl-q">' + ex.t + "</p>") + '<p class="pl-ans">Answer: ' + exA(ex) + "</p>", s: "So the answer is " + sayText(exA(ex)).replace(/[.。!?]+$/, "") + ".", title: "Answer" });
    sc.push({ h: '<p class="pl-big">' + L[1] + "</p>", s: "Watch out! " + L[1], title: "Watch out" });
    var i = 0, playing = true, muted = false, tmo = null, syn = window.speechSynthesis;
    root.innerHTML = '<div class="ttp-card ttp-player"><div class="ttp-top"><span>' + esc(t.name) + ' · animated lesson</span><span class="pl-count"></span></div><div class="pl-stage"><div class="pl-title"></div><div class="pl-body"></div><div class="pl-cap"></div></div><div class="pl-bar"><i></i></div><div class="ttp-act"><button class="ttp-go pl-pp">Pause</button> <button class="ttp-skip pl-prev">Back</button> <button class="ttp-skip pl-next">Skip</button> <button class="ttp-skip pl-mute">Sound off</button> <button class="ttp-skip pl-done">Start practising</button> <button class="ttp-skip pl-close">All lessons</button></div></div>';
    var stage = root.querySelector(".pl-body"), cap = root.querySelector(".pl-cap"), ttl = root.querySelector(".pl-title"), bar = root.querySelector(".pl-bar i"), cnt = root.querySelector(".pl-count"), pp = root.querySelector(".pl-pp");
    function stop() { clearTimeout(tmo); try { syn && syn.cancel(); } catch (e) {} }
    function show() { stop(); var s = sc[i]; ttl.textContent = s.title; stage.innerHTML = s.h; cap.textContent = sayText(s.s); cnt.textContent = (i + 1) + " / " + sc.length; bar.style.width = (100 * (i + 1) / sc.length) + "%";
      requestAnimationFrame(function () { requestAnimationFrame(function () { stage.classList.add("go"); [].forEach.call(stage.querySelectorAll(".vz-cell,.vz-dot,.vz-box,.vz-tri,.vz-late"), function (e) { e.classList.add("in"); }); }); }); stage.classList.remove("go");
      if (!playing) return; var next = function () { tmo = setTimeout(function () { if (i < sc.length - 1) { i++; show(); } else { playing = false; pp.textContent = "Replay"; } }, 900); };
      if (!muted && syn) { try { pickVoices(); var u = new SpeechSynthesisUtterance(sayText(s.s)); u.lang = VO.en ? VO.en.lang : "en-GB"; u.rate = .95; if (VO.en) u.voice = VO.en; var done1 = false; u.onend = function () { if (!done1) { done1 = true; next(); } }; syn.cancel(); syn.speak(u); tmo = setTimeout(function () { if (!done1) { done1 = true; next(); } }, 4000 + sayText(s.s).split(" ").length * 450); return; } catch (e) {} }
      tmo = setTimeout(function () { next(); }, 1500 + sayText(s.s).split(" ").length * 330); }
    pp.onclick = function () { if (pp.textContent === "Replay") { i = 0; playing = true; pp.textContent = "Pause"; return show(); } playing = !playing; pp.textContent = playing ? "Pause" : "Play"; if (playing) show(); else stop(); };
    root.querySelector(".pl-prev").onclick = function () { if (i) { i--; show(); } };
    root.querySelector(".pl-next").onclick = function () { if (i < sc.length - 1) { i++; show(); } };
    root.querySelector(".pl-mute").onclick = function (e) { muted = !muted; e.target.textContent = muted ? "Sound on" : "Sound off"; if (muted) try { syn.cancel(); } catch (x) {} show(); };
    root.querySelector(".pl-close").onclick = function () { stop(); try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} home("videos"); };
    root.querySelector(".pl-done").onclick = function () { stop(); track("ttp_video_done", { topic: t.id, scene: i }); start(t); };
    track("ttp_video_start", { topic: t.id }); show(); toTop();
  }

  function home(jump) {
    clearInterval(TIMER); E = null; try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {} var k = kid(), d = today(), doneToday = k.daily[KEYSUB] === d, best = (k.speed || {})[KEYSUB] || 0;
    var scored = topics.map(function (t) { return { t: t, m: mastery(t.id, statsOf(t.id)) }; });
    var rec2 = scored.filter(function (x) { return x.m != null && x.m < 70; }).sort(function (a, b) { return a.m - b.m; }).slice(0, 3);
    var vids = topics.filter(function (t) { return LEARN[t.id] && G[t.id]; }), due = dueMistakes().length, saved = mlist().length, pi = paperItems().length;
    var row = function (cls, ico, title, sub, btns) { return '<div class="ttp-row' + (cls ? " " + cls : "") + '"><span class="ttp-ri">' + ico + '</span><div class="ttp-rt"><b>' + title + "</b><span>" + sub + '</span></div><div class="ttp-rb">' + btns + "</div></div>"; };
    root.innerHTML = profileBar(home) +
      '<div class="ttp-start"><div class="ttp-hero' + (doneToday ? " done" : "") + '"><span class="ttp-kick">' + (doneToday ? "Today’s challenge · done" : "Today’s challenge") + "</span><h2>" + (doneToday ? "Well done! See you tomorrow." : "5 mixed questions, double coins") + "</h2><p>" + (doneToday ? "Your streak is safe. Pick any topic below to keep practising." : "A quick mix from every topic. Do it each day to build your streak.") + "</p>" + (doneToday ? "" : '<button class="ttp-dgo">Start today’s challenge</button>') + "</div>" +
      '<div class="ttp-rows">' +
      (vids.length ? row("", IC.play, "Video lessons", vids.length + " short animated lessons with sound", '<button class="ttp-vgo">Watch</button>') : "") +
      row("", IC.clock, "Timed test", "Mock test: 20 questions in 30 min" + (pi >= 10 ? " · Booklet A: " + pi + " exam questions in " + Math.ceil(pi * 1.5) + " min" : ""), '<button class="ttp-tgo" data-k="mock">Mock test</button>' + (pi >= 10 ? '<button class="ttp-tgo alt" data-k="paper">Booklet A</button>' : "")) +
      row(due ? "hot" : "", IC.redo, "Review my mistakes", saved ? (due ? due + " due today · " : "None due today · ") + saved + " saved" : "Wrong answers are saved here, so you can try them again later", saved ? '<button class="ttp-rgo">Review</button>' : '<button class="ttp-off" disabled>None yet</button>') +
      (SUB === "maths" ? row("", IC.bolt, "Speed round", "How many can you get right in 60 seconds?" + (best ? " Best: " + best : ""), '<button class="ttp-sgo">Go</button>') : "") +
      "</div></div>" +
      (rec2.length ? '<h2 class="ttp-h">Recommended for you</h2><p class="ttp-hs">Your weakest topics right now. A few more rounds will lift them.</p><div class="ttp-topics">' + rec2.map(function (x) { return card(x.t, x.m, true); }).join("") + "</div>" : "") +
      (vids.length ? '<h2 class="ttp-h" id="ttpVideos">Video lessons</h2><p class="ttp-hs">About a minute each: the key idea, a worked example step by step, and a common mistake to avoid.</p><div class="ttp-vids">' + vids.map(vcard).join("") + "</div>" : "") +
      '<h2 class="ttp-h">All topics</h2><p class="ttp-hs">Tap a topic to practise 10 questions with instant marking.' + (vids.length ? " Tap Lesson to watch first." : "") + '</p><div class="ttp-topics">' + scored.map(function (x) { return card(x.t, x.m); }).join("") + "</div>" +
      '<p class="ttp-note">' + (syncCode() ? "Progress is synced with your other devices. " : "Progress is saved on this device. ") + '<a href="' + root.dataset.report + '">Parent progress report →</a></p>';
    var byId = function (id) { return topics.filter(function (x) { return x.id === id; })[0]; };
    [].forEach.call(root.querySelectorAll(".ttp-tmain"), function (b) { b.onclick = function () { var t = byId(b.dataset.id), s = statsOf(t.id); if (LEARN[t.id] && G[t.id] && (!s || s.n < 5)) lesson(t); else start(t); }; });
    [].forEach.call(root.querySelectorAll("[data-v]"), function (b) { b.onclick = function () { var t = byId(b.dataset.v); try { history.replaceState(null, "", "#lesson-" + t.id); } catch (e) {} player(t); }; });
    var vg = root.querySelector(".ttp-vgo"); if (vg) vg.onclick = function () { var v = document.getElementById("ttpVideos"); if (v) v.scrollIntoView({ behavior: "smooth", block: "start" }); };
    var dg = root.querySelector(".ttp-dgo"); if (dg) dg.onclick = function () { start({ id: "daily", name: "Today’s challenge", mixed: true, daily: true }); };
    var sg = root.querySelector(".ttp-sgo"); if (sg) sg.onclick = speed;
    var rg = root.querySelector(".ttp-rgo"); if (rg) rg.onclick = function () { reviewStart(!due); };
    [].forEach.call(root.querySelectorAll(".ttp-tgo"), function (b) { b.onclick = function () { examStart(b.dataset.k); }; });
    if (jump === "videos") setTimeout(function () { var v = document.getElementById("ttpVideos"); if (v) v.scrollIntoView({ block: "start" }); }, 60);
  }

  var IC = { play: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 8.5l5.5 3.5-5.5 3.5z" fill="currentColor"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/></svg>',
    redo: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>' };
  function card(t, m, rec) {
    var s = statsOf(t.id), sub = m == null ? (s && s.n ? s.n + " done" : t.gen ? "Unlimited questions" : t.items.length + " questions") : m + "% mastery" + (t.gen && !t.eng ? " · level " + (s.lvl || 1) : "");
    var col = m == null ? "#cfdaf3" : m >= 80 ? "#16a34a" : m >= 60 ? "#f2b705" : "#dc2626", v = LEARN[t.id] && G[t.id];
    return '<div class="ttp-topic' + (rec ? " rec" : "") + '"><button class="ttp-tmain" data-id="' + esc(t.id) + '"><b>' + esc(t.name) + "</b><small>" + sub + '</small><span class="ttp-m"><i style="width:' + (m || 0) + "%;background:" + col + '"></i></span></button>' +
      (v ? '<button class="ttp-tw" data-v="' + esc(t.id) + '" aria-label="Watch the ' + esc(t.name) + ' video lesson">' + IC.play + "<span>Lesson</span></button>" : "") + "</div>";
  }
  function vcard(t) { return '<button class="ttp-vid" data-v="' + esc(t.id) + '"><span class="ttp-vth"><svg viewBox="0 0 160 90" aria-hidden="true"><rect width="160" height="90" rx="10" fill="#1f3c88"/><path d="M0 70 Q40 52 80 64 T160 56 V90 H0z" fill="#142a66"/><circle cx="132" cy="64" r="14" fill="#f2b705"/><path d="M127.5 57 138.5 64 127.5 71z" fill="#121a33"/></svg><i>' + esc(t.name) + '</i><em>1 min</em></span><b>' + esc(t.name) + "</b><small>Animated lesson with sound</small></button>"; }

  function exQ(e, mark) { return e.k === "mcq" ? e.t + '<ol class="pl-opts">' + e.o.map(function (o, i) { return "<li" + (mark && i === e.a ? ' class="ok"' : "") + ">" + o + "</li>"; }).join("") + "</ol>" : e.t; }
  function exA(e) { return e.k === "mcq" ? e.o[e.a] : showAns(e.a); }
  function lesson(t) {
    var L = LEARN[t.id], ex = [G[t.id].g(1), G[t.id].g(2)];
    root.innerHTML = '<div class="ttp-card ttp-lesson"><div class="ttp-top"><span>' + esc(t.name) + '</span><span>Lesson</span></div><div class="ttp-bar"><i style="width:0"></i></div>' +
      '<div class="ttp-watch"><button class="ttp-wgo"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#f2b705"/><path d="M10 8l6 4-6 4z" fill="#121a33"/></svg>Watch the animated lesson</button><span>About 1 minute, with sound</span></div>' +
      '<div class="ttp-step on"><span class="ttp-sn1">1</span><div><b>The key idea</b><p>' + L[0] + "</p></div></div>" +
      ex.map(function (e, i) { return '<div class="ttp-step"><span class="ttp-sn1">' + (i + 2) + '</span><div><b>Worked example ' + (i + 1) + '</b><div class="ttp-exq">' + exQ(e) + '</div><div class="ttp-exs" hidden><p><b>Answer: ' + exA(e) + "</b></p><p>" + String(e.w).split(/;\s*/).map(function (x, j) { return "<span>Step " + (j + 1) + ": " + x + "</span>"; }).join("<br>") + '</p></div><button class="ttp-reveal">Show the working</button></div></div>'; }).join("") +
      '<div class="ttp-step"><span class="ttp-sn1">4</span><div><b>Watch out</b><p>' + L[1] + '</p></div></div><div class="ttp-act"><button class="ttp-go">Start practising</button> <button class="ttp-skip">Back to topics</button></div></div>';
    [].forEach.call(root.querySelectorAll(".ttp-reveal"), function (b) { b.onclick = function () { b.previousElementSibling.hidden = false; b.remove(); }; });
    var steps = root.querySelectorAll(".ttp-step"), n = 0, bar = root.querySelector(".ttp-bar i"); (function next() { if (n >= steps.length) return; steps[n].classList.add("on"); bar.style.width = (100 * (n + 1) / steps.length) + "%"; n++; setTimeout(next, 450); })();
    root.querySelector(".ttp-go").onclick = function () { track("ttp_lesson_done", { topic: t.id }); start(t); }; root.querySelector(".ttp-skip").onclick = home; root.querySelector(".ttp-wgo").onclick = function () { player(t); }; toTop();
  }
  function start(t) {
    var qs = [], n = t.daily ? 5 : 10;
    if (t.mixed) { var pool = shuffle(topics.filter(function (x) { return !x.mixed; })); for (var i = 0; i < n; i++) { var tp = pool[i % pool.length]; qs.push({ tp: tp, item: tp.items ? P(tp.items) : null }); } }
    else if (t.gen) { var its = t.items ? shuffle(t.items) : []; for (var j = 0; j < n; j++) qs.push(its.length && j % 2 === 1 ? { tp: t, item: its.pop() } : { tp: t }); }
    else shuffle(t.items).slice(0, n).forEach(function (it) { qs.push({ tp: t, item: it }); });
    S = { t: t, qs: qs, i: 0, right: 0, coins: 0, lv: {}, streak: {}, run: 0 };
    topics.forEach(function (x) { if (x.gen) { var s = statsOf(x.id); S.lv[x.id] = (s && s.lvl) || 1; } });
    track("ttp_start", { level: LV, subject: SUB, topic: t.id }); ask();
  }
  function speed() {
    var pool = MATHS[LV].filter(function (id) { return LEARN[id]; });
    S = { t: { id: "speed", name: "Speed round" }, speed: true, end: Date.now() + 60000, i: 0, right: 0, n: 0, coins: 0, lv: {}, streak: {}, run: 0, qs: [] };
    for (var i = 0, tries = 0; S.qs.length < 80 && tries < 2000; tries++) { var id = P(pool), L = P([1, 1, 2]), g = G[id].g(L); if (g.a && g.a.type === "num") S.qs.push({ tp: { id: id, name: G[id].name, gen: true, eng: true }, g0: g }); }
    track("ttp_speed_start", { level: LV }); ask();
    TIMER = setInterval(function () { var left = Math.max(0, Math.ceil((S.end - Date.now()) / 1000)), el = root.querySelector(".ttp-clock"); if (el) el.textContent = left + "s"; if (left <= 0) { clearInterval(TIMER); doneSpeed(); } }, 250);
  }
  function doneSpeed() {
    var k = kid(); k.speed = k.speed || {}; var best = k.speed[KEYSUB] || 0, nb = S.right > best; if (nb) k.speed[KEYSUB] = S.right; var c = S.right * 3; k.coins += c; var bs = checkBadges(k); saveAll(DB); syncNow();
    track("ttp_speed_done", { level: LV, score: S.right });
    root.innerHTML = profileBar(home) + '<div class="ttp-card ttp-end"><p class="ttp-sum">Speed round</p><h2>' + S.right + " right in 60 seconds</h2><p>" + (nb ? "New personal best!" : "Your best is " + best + ". Try again to beat it.") + '</p><p class="ttp-earn">' + ICON.coin + " +" + c + ' coins</p><div class="ttp-act"><button class="ttp-again">Play again</button> <button class="ttp-back">Back to topics</button></div></div>';
    root.querySelector(".ttp-again").onclick = speed; root.querySelector(".ttp-back").onclick = home;
  }
  function toTop() { try { var r = root.getBoundingClientRect(); if (r.top < 60 || r.top > innerHeight * .6) window.scrollTo({ top: window.scrollY + r.top - 100, behavior: "smooth" }); } catch (e) {} }
  function ask() {
    if (!S.speed && S.i >= S.qs.length) { done(); return toTop(); }
    if (S.i === 0) toTop();
    var q = S.qs[S.i], tp = q.tp, html, body = "", hint = "";
    if (tp.gen && !q.item) { var L = S.lv[tp.id] || 1; q.g = q.g0 || G[tp.id].g(L); q.L = L;
      if (q.g.k === "mcq") { q.item = { k: "mcq", t: q.g.t, o: q.g.o, a: q.g.a, w: q.g.w }; }
      else { html = q.g.t; body = '<input class="ttp-in" inputmode="' + (q.g.a.type === "text" ? "text" : "decimal") + '" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Your answer"><p class="ttp-hint">' + (q.g.a.type === "frac" ? "Type fractions like 3/4 and mixed numbers like 1 2/3." : q.g.a.type === "num" && q.g.a.unit ? "Units are optional." : "") + "</p>";
        if (!S.speed && !tp.eng && String(q.g.w).indexOf(";") > 0) hint = String(q.g.w).split(/;\s*/)[0]; } }
    if (q.item) { var it = q.item; html = it.k === "fix" ? it.t + '<div class="ttp-ctx">' + it.ctx + "</div>" : it.k === "syn" ? 'Rewrite as one sentence, starting with the given words:<div class="ttp-ctx">' + it.t + '</div><div class="ttp-ctx"><b>' + it.start + "</b> …" + (it.end ? " <b>" + it.end + "</b>" : "") + "</div>" : it.t;
      if (it.fig) html += '<div class="ttp-fig">' + it.fig + "</div>";
      body = it.k === "mcq" ? '<div class="ttp-opts">' + it.o.map(function (o, k) { return '<button class="ttp-opt" data-k="' + k + '"><span>' + (k + 1) + "</span>" + o + "</button>"; }).join("") + "</div>" : it.k === "syn" ? '<textarea class="ttp-in" rows="2" placeholder="Write your sentence"></textarea>' : '<input class="ttp-in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Correct word">'; }
    var top = S.speed ? '<span>Speed round · ' + S.right + ' right</span><span class="ttp-clock">' + Math.max(0, Math.ceil((S.end - Date.now()) / 1000)) + "s</span>"
      : "<span>" + esc(S.t.name) + (S.t.mixed ? " · " + esc(tp.name) : "") + "</span><span>" + (S.i + 1) + " / " + S.qs.length + (tp.gen && !tp.eng && q.L ? " · level " + q.L : "") + "</span>";
    root.innerHTML = '<div class="ttp-card"><div class="ttp-top">' + top + '<span class="ttp-tools"><button class="ttp-say" title="Read aloud" aria-label="Read the question aloud">' + SPK + "</button>" + (S.speed ? "" : '<span class="ttp-c">' + ICON.coin + "+" + S.coins + "</span>") + '</span></div><div class="ttp-bar"><i style="width:' + (S.speed ? 100 * Math.max(0, S.end - Date.now()) / 60000 : 100 * S.i / S.qs.length) + '%"></i></div><div class="ttp-q">' + html + "</div>" + body +
      (hint ? '<button class="ttp-hbtn">Show a hint</button><div class="ttp-htxt" hidden>Hint: ' + hint + "</div>" : "") + '<div class="ttp-fb" hidden></div><div class="ttp-act"><button class="ttp-go">' + (q.item && q.item.k === "syn" ? "Show model answer" : "Check") + '</button> <button class="ttp-skip">' + (S.speed ? "Stop" : "Back to topics") + "</button>" + (LEARN[tp.id] && !S.speed && !S.t.mixed ? ' <button class="ttp-les">Lesson</button>' : "") + "</div></div>";
    var go = root.querySelector(".ttp-go"), inp = root.querySelector(".ttp-in"), hb = root.querySelector(".ttp-hbtn"), ls = root.querySelector(".ttp-les");
    root.querySelector(".ttp-skip").onclick = function () { clearInterval(TIMER); home(); };
    root.querySelector(".ttp-say").onclick = function (e) { speak(root.querySelector(".ttp-q"), e.currentTarget); };
    if (ls) ls.onclick = function () { lesson(tp); };
    if (hb) hb.onclick = function () { root.querySelector(".ttp-htxt").hidden = false; hb.remove(); q.hinted = true; };
    if (q.item && q.item.k === "mcq") root.querySelectorAll(".ttp-opt").forEach(function (b) { b.onclick = function () { root.querySelectorAll(".ttp-opt").forEach(function (x) { x.classList.remove("sel"); }); b.classList.add("sel"); q.pick = +b.dataset.k; if (S.speed) go.click(); }; });
    if (inp) { inp.focus({ preventScroll: true }); inp.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); go.click(); } }); }
    go.onclick = function () { mark(q, inp); };
  }
  function gain(ok, q) { if (!ok) { S.run = 0; return 0; } S.run++; var c = (q.hinted ? 5 : 10) + (S.run >= 3 ? 5 : 0); if (S.t.daily) c *= 2; S.coins += c; kid().coins += c; saveAll(DB); return c; }
  function mark(q, inp) {
    var fb = root.querySelector(".ttp-fb"), go = root.querySelector(".ttp-go"), ok, msg = "", sol = "";
    if (q.tp.gen && !q.item) { if (!inp.value.trim()) return; var c = check(q.g.a, inp.value); ok = c.ok; msg = c.msg || ""; sol = "<b>Answer: " + showAns(q.g.a) + "</b><br>" + q.g.w;
      var id = q.tp.id, st = S.streak[id] = S.streak[id] || { r: 0, w: 0 };
      if (!q.tp.eng) { if (ok) { st.r++; st.w = 0; if (st.r >= 3 && S.lv[id] < 3) { S.lv[id]++; st.r = 0; } } else { st.w++; st.r = 0; if (st.w >= 2 && S.lv[id] > 1) { S.lv[id]--; st.w = 0; } } }
      if (!S.speed) rec(KEYSUB, id, ok, S.lv[id]); }
    else { var it = q.item;
      if (it.k === "mcq") { if (q.pick == null) return; ok = q.pick === it.a; root.querySelectorAll(".ttp-opt").forEach(function (b, k) { b.disabled = true; if (k === it.a) b.classList.add("ok"); else if (k === q.pick) b.classList.add("bad"); }); sol = "<b>Answer: (" + (it.a + 1) + ")</b> " + (it.w || ""); }
      else if (it.k === "fix") { if (!inp.value.trim()) return; ok = it.ans.some(function (x) { return x.toLowerCase() === inp.value.trim().toLowerCase(); }); sol = "<b>Answer: " + esc(it.ans.join(" / ")) + "</b><br>" + (it.w || ""); }
      else { fb.hidden = false; fb.className = "ttp-fb"; fb.innerHTML = "<b>Model answer:</b> " + it.model + '<p>Compare it with your sentence. Did you get it right?</p><button class="ttp-self" data-ok="1">Yes</button> <button class="ttp-self" data-ok="0">Not yet</button>'; go.remove();
        fb.querySelectorAll(".ttp-self").forEach(function (b) { b.onclick = function () { var y = b.dataset.ok === "1"; if (y) S.right++; rec(KEYSUB, q.tp.id, y); gain(y, q); if (S.t.review) updateMistake(q.mid, y); S.i++; ask(); }; }); return; }
      if (!S.speed) rec(KEYSUB, q.tp.id, ok); }
    if (S.speed) { if (ok) S.right++; S.n++; fb.hidden = false; fb.className = "ttp-fb " + (ok ? "ok" : "bad"); fb.innerHTML = ok ? "Correct!" : "Answer: " + (q.g && !q.item ? showAns(q.g.a) : "(" + (q.item.a + 1) + ")"); if (inp) inp.disabled = true; go.disabled = true;
      setTimeout(function () { if (Date.now() < S.end) { S.i++; ask(); } }, ok ? 450 : 1300); return; }
    if (ok) S.right++; var got = gain(ok, q);
    if (S.t.review) updateMistake(q.mid, ok); else if (!ok) noteMistake(q);
    fb.hidden = false; fb.className = "ttp-fb " + (ok ? "ok" : "bad"); fb.innerHTML = (ok ? "Correct! <span class=\"ttp-plus\">+" + got + " coins</span>" : "Not quite. " + msg) + '<div class="ttp-sol">' + sol + "</div>";
    var cc = root.querySelector(".ttp-c"); if (cc) cc.innerHTML = ICON.coin + "+" + S.coins;
    if (inp) inp.disabled = true; var hb = root.querySelector(".ttp-hbtn"); if (hb) hb.remove();
    go.textContent = S.i + 1 >= S.qs.length ? "See my score" : "Next question"; go.onclick = function () { S.i++; ask(); }; go.focus({ preventScroll: true });
  }
  function done() {
    var n = S.qs.length, r = S.right, k = kid(), stars = r >= n * .9 ? 3 : r >= n * .7 ? 2 : r >= n * .4 ? 1 : 0;
    if (S.t.daily) { k.daily[KEYSUB] = today(); k.dailyCount++; }
    var nb = []; if (r === n && n >= 10) award(k, "perfect", nb); nb = nb.concat(checkBadges(k)); saveAll(DB); syncNow();
    track("ttp_done", { level: LV, subject: SUB, topic: S.t.id, score: r });
    var bn = function (id) { return BADGES.filter(function (b) { return b[0] === id; })[0]; };
    root.innerHTML = profileBar(home) + '<div class="ttp-card ttp-end"><div class="ttp-stars">' + [0, 1, 2].map(function (i) { return '<svg viewBox="0 0 24 24" class="' + (i < stars ? "on" : "") + '"><path d="m12 2 3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6z"/></svg>'; }).join("") + "</div><h2>" + r + " out of " + n + "</h2><p>" + (stars === 3 ? "Excellent work!" : stars === 2 ? "Good job! One more try for 3 stars?" : "Read the worked solutions, then try again.") + '</p><p class="ttp-earn">' + ICON.coin + " +" + S.coins + " coins" + (S.t.daily ? " (double coins for today’s challenge)" : "") + "</p>" +
      (nb.length ? '<div class="ttp-newb">' + nb.map(function (id) { var b = bn(id); return '<span>' + ICON.medal + "<b>New badge: " + b[1] + "</b><small>" + b[2] + "</small></span>"; }).join("") + "</div>" : "") +
      '<div class="ttp-act">' + (S.t.daily ? "" : '<button class="ttp-again">Practise again</button> ') + '<button class="ttp-back">Choose another topic</button> <button class="ttp-shopb">Avatar shop</button></div><p class="ttp-note"><a href="' + root.dataset.report + '">Parent progress report →</a> · Need 1-to-1 help? <a href="' + root.dataset.tutor + '">Get free tutor profiles in 24 hours</a></p></div>';
    var ag = root.querySelector(".ttp-again"); if (ag) ag.onclick = function () { start(S.t); }; root.querySelector(".ttp-back").onclick = home; root.querySelector(".ttp-shopb").onclick = function () { shop(home); };
  }
  syncNow(function (ok) { if (ok && !S) home(); });
  (function () { var h = (location.hash || "").slice(1), m = h.match(/^lesson-(.+)$/), t = m && topics.filter(function (x) { return x.id === m[1]; })[0];
    if (t && LEARN[t.id] && G[t.id]) { home(); player(t); } else home(h === "videos" ? "videos" : null); })();

  function report(el) {
    var draw = function () {
      var k = kid(), LVN = { p3: "Primary 3", p4: "Primary 4", p5: "Primary 5", p6: "Primary 6 (PSLE)" }, SUBN = { maths: "Maths", science: "Science", english: "English", chinese: "Chinese" };
      var keys = Object.keys(k.stats).sort(), name = function (t) { return t === "mixed" ? "Mixed practice" : t === "paper" ? "Exam-style MCQ" : (G[t] ? G[t].name : t); };
      var top = profileBar(draw) + '<div class="ttp-card"><h2>' + esc(k.name) + '’s summary</h2><p class="ttp-sum">' + k.tot.n + " questions answered · " + (k.tot.n ? Math.round(100 * k.tot.r / k.tot.n) : 0) + "% correct · best streak " + k.best + (k.best === 1 ? " day" : " days") + "</p>" +
        '<div class="ttp-badges">' + BADGES.map(function (b) { var got = !!k.badges[b[0]]; return '<span class="' + (got ? "got" : "") + '" title="' + esc(b[2]) + '">' + ICON.medal + "<b>" + b[1] + "</b><small>" + b[2] + "</small></span>"; }).join("") + "</div></div>";
      if (!keys.length) { el.innerHTML = top + '<div class="ttp-card"><h2>No practice yet</h2><p>Once your child answers a few questions, this page shows their strong and weak topics.</p><p><a href="' + el.dataset.hub + '">Start practising →</a></p></div>'; return; }
      el.innerHTML = top + keys.map(function (ks) { var p = ks.split("-"), rows = Object.keys(k.stats[ks]).filter(function (t) { return t !== "mixed"; }).map(function (t) { var s = k.stats[ks][t]; return { t: name(t), m: mastery(t, s), pct: Math.round(100 * s.r / s.n), n: s.n, lvl: G[t] && !G[t].mcq && t.indexOf("en-") ? s.lvl : null }; }).sort(function (a, b) { return (a.m == null ? 101 : a.m) - (b.m == null ? 101 : b.m); });
        var weak = rows.filter(function (r) { return r.m != null && r.m < 60; }).map(function (r) { return r.t; });
        var ex = (k.exams || {})[ks] || [], mk = ((k.mistakes || {})[ks] || []).length;
        return '<div class="ttp-card"><h2>' + LVN[p[0]] + " " + SUBN[p[1]] + '</h2>' + (weak.length ? '<p class="ttp-sum"><b>Needs work:</b> ' + esc(weak.join(", ")) + "</p>" : "") + (ex.length ? '<p class="ttp-sum"><b>Timed tests:</b> ' + ex.slice(-5).map(function (e) { return e.d.slice(5).replace("-", "/") + " " + (e.k === "paper" ? "Booklet A" : "Mock") + " " + Math.round(100 * e.s / e.n) + "%"; }).join(" · ") + "</p>" : "") + (mk ? '<p class="ttp-sum"><b>Mistakes to review:</b> ' + mk + "</p>" : "") + '<table class="ttp-rep"><tr><th>Topic</th><th>Mastery</th><th>Correct</th><th>Done</th></tr>' + rows.map(function (r) { var col = r.m == null ? "#cfdaf3" : r.m >= 80 ? "#16a34a" : r.m >= 60 ? "#f2b705" : "#dc2626";
          return "<tr><td>" + esc(r.t) + (r.lvl ? " <small>(level " + r.lvl + ")</small>" : "") + '</td><td><span class="ttp-pbar"><i style="width:' + (r.m || 0) + "%;background:" + col + '"></i></span> ' + (r.m == null ? "too few" : r.m + "%") + "</td><td>" + r.pct + "%</td><td>" + r.n + "</td></tr>"; }).join("") + "</table></div>"; }).join("") +
        '<p class="ttp-note"><button class="ttp-print" onclick="window.print()">Print this report</button> <a class="ttp-wa" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(k.name + "'s practice report: " + k.tot.n + " questions, " + (k.tot.n ? Math.round(100 * k.tot.r / k.tot.n) : 0) + "% correct. Needs work: " + (keys.map(function (ks) { return Object.keys(k.stats[ks]).filter(function (t) { var m = mastery(t, k.stats[ks][t]); return t !== "mixed" && m != null && m < 60; }).map(name).join(", "); }).filter(Boolean).join("; ") || "nothing yet") + ". (Tutor Trust SG online practice)") + '">Share on WhatsApp</a> <button class="ttp-clear">Clear this child’s progress</button></p>';
      var c = el.querySelector(".ttp-clear"); if (c) c.onclick = function () { if (window.confirm("Clear all practice progress for " + kid().name + " on this device?")) { var nm = kid().name; DB.kids[DB.cur] = blank(nm); saveAll(DB); draw(); } };
    };
    draw();
  }
})();
