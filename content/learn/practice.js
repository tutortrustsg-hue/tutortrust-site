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

  /* ---------------- store: child profiles, coins, streaks, badges ---------------- */
  var KEY = "tt-practice";
  var today = function () { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); };
  var dayDiff = function (a, b) { return Math.round((new Date(b + "T12:00:00") - new Date(a + "T12:00:00")) / 864e5); };
  function blank(name) { return { name: name, coins: 0, last: "", streak: 0, best: 0, badges: {}, daily: {}, dailyCount: 0, stats: {}, tot: { r: 0, n: 0 } }; }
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

  /* ---------------- UI ---------------- */
  window.TTP_TEST = { G: G, MATHS: MATHS, check: check, showAns: showAns };
  var root = document.getElementById("ttp"); if (!root) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function profileBar(onChange) {
    var k = kid(), streakLive = k.last && dayDiff(k.last, today()) <= 1 ? k.streak : 0;
    var opts = Object.keys(DB.kids).map(function (id) { return '<option value="' + id + '"' + (id === DB.cur ? " selected" : "") + ">" + esc(DB.kids[id].name) + "</option>"; }).join("") + '<option value="__add">+ Add a child</option><option value="__ren">Rename this child</option>';
    var h = '<div class="ttp-dash"><label class="ttp-who">Practising as <select class="ttp-kid">' + opts + "</select></label>" +
      '<span class="ttp-stat" title="Coins">' + ICON.coin + "<b>" + k.coins + "</b> coins</span>" +
      '<span class="ttp-stat" title="Days in a row">' + ICON.fire + "<b>" + streakLive + "</b>-day streak</span>" +
      '<span class="ttp-stat" title="Badges">' + ICON.medal + "<b>" + Object.keys(k.badges).length + "</b>/" + BADGES.length + " badges</span></div>";
    setTimeout(function () { var sel = root.querySelector(".ttp-kid"); if (!sel) return; sel.onchange = function () {
      var v = sel.value; if (v === "__add") { var n = (window.prompt("Child's name (first name or nickname only)") || "").trim().slice(0, 20); if (n) { var id = "k" + Date.now(); DB.kids[id] = blank(n); DB.cur = id; } }
      else if (v === "__ren") { var r = (window.prompt("New name", kid().name) || "").trim().slice(0, 20); if (r) kid().name = r; } else DB.cur = v;
      saveAll(DB); onChange(); }; }, 0);
    return h;
  }
  if (root.dataset.mode === "report") return report(root);
  var LV = root.dataset.level, SUB = root.dataset.subject, KEYSUB = LV + "-" + SUB;
  var BANK = window.TTP_BANK || [];
  var topics = [];
  if (SUB === "maths") { MATHS[LV].forEach(function (k) { topics.push({ id: k, name: G[k].name, gen: true }); }); if (BANK.length) topics.push({ id: "paper", name: "Exam-style MCQ", items: BANK }); }
  else { var by = {}; BANK.forEach(function (q) { var t = q.topic.split(":")[0].trim(); (by[t] = by[t] || []).push(q); }); Object.keys(by).forEach(function (t) { topics.push({ id: t, name: t, items: by[t] }); });
    if (SUB === "english") Object.keys(EG).forEach(function (k) { topics.push({ id: k, name: EG[k].name, gen: true, eng: true }); }); }
  var S = null;
  function statsOf(id) { var s = kid().stats[KEYSUB]; return s && s[id]; }
  function home() {
    var k = kid(), d = today(), doneToday = k.daily[KEYSUB] === d;
    var scored = topics.map(function (t) { return { t: t, m: mastery(t.id, statsOf(t.id)) }; });
    var rec2 = scored.filter(function (x) { return x.m != null && x.m < 70; }).sort(function (a, b) { return a.m - b.m; }).slice(0, 3);
    root.innerHTML = profileBar(home) +
      '<div class="ttp-daily' + (doneToday ? " done" : "") + '"><div><b>' + (doneToday ? "Today’s challenge: done ✓" : "Today’s challenge") + "</b><span>" + (doneToday ? "Come back tomorrow to keep your streak going." : "5 mixed questions · double coins · keeps your streak going") + "</span></div>" + (doneToday ? "" : '<button class="ttp-dgo">Start</button>') + "</div>" +
      (rec2.length ? '<h2 class="ttp-h">Recommended for you</h2><div class="ttp-topics">' + rec2.map(function (x) { return card(x.t, x.m, true); }).join("") + "</div>" : "") +
      '<h2 class="ttp-h">All topics</h2><div class="ttp-topics">' + scored.map(function (x) { return card(x.t, x.m); }).join("") + "</div>" +
      '<p class="ttp-note">Progress is saved on this device. <a href="' + root.dataset.report + '">Parent progress report →</a></p>';
    root.querySelectorAll(".ttp-topic").forEach(function (b) { b.onclick = function () { start(topics.filter(function (t) { return t.id === b.dataset.id; })[0]); }; });
    var dg = root.querySelector(".ttp-dgo"); if (dg) dg.onclick = function () { start({ id: "daily", name: "Today’s challenge", mixed: true, daily: true }); };
  }
  function card(t, m, rec) {
    var s = statsOf(t.id), sub = m == null ? (s && s.n ? s.n + " done · keep going" : t.gen ? "Unlimited questions" : t.items.length + " questions") : m + "% mastery" + (t.gen && !t.eng ? " · level " + (s.lvl || 1) : "");
    var col = m == null ? "#cfdaf3" : m >= 80 ? "#16a34a" : m >= 60 ? "#f2b705" : "#dc2626";
    return '<button class="ttp-topic' + (rec ? " rec" : "") + '" data-id="' + esc(t.id) + '"><b>' + esc(t.name) + "</b><small>" + sub + '</small><span class="ttp-m"><i style="width:' + (m || 0) + "%;background:" + col + '"></i></span></button>';
  }
  function start(t) {
    var qs = [], n = t.daily ? 5 : 10;
    if (t.mixed) { var pool = shuffle(topics.filter(function (x) { return !x.mixed; })); for (var i = 0; i < n; i++) { var tp = pool[i % pool.length]; qs.push({ tp: tp, item: tp.items ? P(tp.items) : null }); } }
    else if (t.gen) { for (var j = 0; j < n; j++) qs.push({ tp: t }); }
    else shuffle(t.items).slice(0, n).forEach(function (it) { qs.push({ tp: t, item: it }); });
    S = { t: t, qs: qs, i: 0, right: 0, coins: 0, lv: {}, streak: {}, run: 0 };
    topics.forEach(function (x) { if (x.gen) { var s = statsOf(x.id); S.lv[x.id] = (s && s.lvl) || 1; } });
    track("ttp_start", { level: LV, subject: SUB, topic: t.id }); ask();
  }
  function toTop() { try { var r = root.getBoundingClientRect(); if (r.top < 60 || r.top > innerHeight * .6) window.scrollTo({ top: window.scrollY + r.top - 100, behavior: "smooth" }); } catch (e) {} }
  function ask() {
    if (S.i >= S.qs.length) { done(); return toTop(); }
    if (S.i === 0) toTop();
    var q = S.qs[S.i], tp = q.tp, html, body = "", hint = "";
    if (tp.gen) { var L = S.lv[tp.id]; q.g = G[tp.id].g(L); q.L = L;
      if (q.g.k === "mcq") { q.item = { k: "mcq", t: q.g.t, o: q.g.o, a: q.g.a, w: q.g.w }; }
      else { html = q.g.t; body = '<input class="ttp-in" inputmode="' + (q.g.a.type === "text" ? "text" : "decimal") + '" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Your answer"><p class="ttp-hint">' + (q.g.a.type === "frac" ? "Type fractions like 3/4 and mixed numbers like 1 2/3." : q.g.a.type === "num" && q.g.a.unit ? "Units are optional." : "") + "</p>";
        var first = String(q.g.w).split(/;\s*/)[0]; if (!tp.eng && String(q.g.w).indexOf(";") > 0) hint = first; } }
    if (q.item) { var it = q.item; html = it.k === "fix" ? it.t + '<div class="ttp-ctx">' + it.ctx + "</div>" : it.k === "syn" ? 'Rewrite as one sentence, starting with the given words:<div class="ttp-ctx">' + it.t + '</div><div class="ttp-ctx"><b>' + it.start + "</b> …" + (it.end ? " <b>" + it.end + "</b>" : "") + "</div>" : it.t;
      if (it.fig) html += '<div class="ttp-fig">' + it.fig + "</div>";
      body = it.k === "mcq" ? '<div class="ttp-opts">' + it.o.map(function (o, k) { return '<button class="ttp-opt" data-k="' + k + '"><span>' + (k + 1) + "</span>" + o + "</button>"; }).join("") + "</div>" : it.k === "syn" ? '<textarea class="ttp-in" rows="2" placeholder="Write your sentence"></textarea>' : '<input class="ttp-in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Correct word">'; }
    root.innerHTML = '<div class="ttp-card"><div class="ttp-top"><span>' + esc(S.t.name) + (S.t.mixed ? " · " + esc(tp.name) : "") + "</span><span>" + (S.i + 1) + " / " + S.qs.length + (tp.gen && !tp.eng && q.L ? " · level " + q.L : "") + '</span><span class="ttp-c">' + ICON.coin + "+" + S.coins + '</span></div><div class="ttp-bar"><i style="width:' + (100 * S.i / S.qs.length) + '%"></i></div><div class="ttp-q">' + html + "</div>" + body +
      (hint ? '<button class="ttp-hbtn">Show a hint</button><div class="ttp-htxt" hidden>Hint: ' + hint + "</div>" : "") + '<div class="ttp-fb" hidden></div><div class="ttp-act"><button class="ttp-go">' + (q.item && q.item.k === "syn" ? "Show model answer" : "Check") + '</button> <button class="ttp-skip">Back to topics</button></div></div>';
    var go = root.querySelector(".ttp-go"), inp = root.querySelector(".ttp-in"), hb = root.querySelector(".ttp-hbtn");
    root.querySelector(".ttp-skip").onclick = home;
    if (hb) hb.onclick = function () { root.querySelector(".ttp-htxt").hidden = false; hb.remove(); q.hinted = true; };
    if (q.item && q.item.k === "mcq") root.querySelectorAll(".ttp-opt").forEach(function (b) { b.onclick = function () { root.querySelectorAll(".ttp-opt").forEach(function (x) { x.classList.remove("sel"); }); b.classList.add("sel"); q.pick = +b.dataset.k; }; });
    if (inp) { inp.focus({ preventScroll: true }); inp.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); go.click(); } }); }
    go.onclick = function () { mark(q, inp); };
  }
  function gain(ok, q) { if (!ok) { S.run = 0; return 0; } S.run++; var c = (q.hinted ? 5 : 10) + (S.run >= 3 ? 5 : 0); if (S.t.daily) c *= 2; S.coins += c; kid().coins += c; saveAll(DB); return c; }
  function mark(q, inp) {
    var fb = root.querySelector(".ttp-fb"), go = root.querySelector(".ttp-go"), ok, msg = "", sol = "";
    if (q.tp.gen && !q.item) { if (!inp.value.trim()) return; var c = check(q.g.a, inp.value); ok = c.ok; msg = c.msg || ""; sol = "<b>Answer: " + showAns(q.g.a) + "</b><br>" + q.g.w;
      var id = q.tp.id, st = S.streak[id] = S.streak[id] || { r: 0, w: 0 };
      if (!q.tp.eng) { if (ok) { st.r++; st.w = 0; if (st.r >= 3 && S.lv[id] < 3) { S.lv[id]++; st.r = 0; } } else { st.w++; st.r = 0; if (st.w >= 2 && S.lv[id] > 1) { S.lv[id]--; st.w = 0; } } }
      rec(KEYSUB, id, ok, S.lv[id]); }
    else { var it = q.item;
      if (it.k === "mcq") { if (q.pick == null) return; ok = q.pick === it.a; root.querySelectorAll(".ttp-opt").forEach(function (b, k) { b.disabled = true; if (k === it.a) b.classList.add("ok"); else if (k === q.pick) b.classList.add("bad"); }); sol = "<b>Answer: (" + (it.a + 1) + ")</b> " + (it.w || ""); }
      else if (it.k === "fix") { if (!inp.value.trim()) return; ok = it.ans.some(function (x) { return x.toLowerCase() === inp.value.trim().toLowerCase(); }); sol = "<b>Answer: " + esc(it.ans.join(" / ")) + "</b><br>" + (it.w || ""); }
      else { fb.hidden = false; fb.className = "ttp-fb"; fb.innerHTML = "<b>Model answer:</b> " + it.model + '<p>Compare it with your sentence. Did you get it right?</p><button class="ttp-self" data-ok="1">Yes</button> <button class="ttp-self" data-ok="0">Not yet</button>'; go.remove();
        fb.querySelectorAll(".ttp-self").forEach(function (b) { b.onclick = function () { var y = b.dataset.ok === "1"; if (y) S.right++; rec(KEYSUB, q.tp.id, y); gain(y, q); S.i++; ask(); }; }); return; }
      rec(KEYSUB, q.tp.id, ok); }
    if (ok) S.right++; var got = gain(ok, q);
    fb.hidden = false; fb.className = "ttp-fb " + (ok ? "ok" : "bad"); fb.innerHTML = (ok ? "Correct! <span class=\"ttp-plus\">+" + got + " coins</span>" : "Not quite. " + msg) + '<div class="ttp-sol">' + sol + "</div>";
    var cc = root.querySelector(".ttp-c"); if (cc) cc.innerHTML = ICON.coin + "+" + S.coins;
    if (inp) inp.disabled = true; var hb = root.querySelector(".ttp-hbtn"); if (hb) hb.remove();
    go.textContent = S.i + 1 >= S.qs.length ? "See my score" : "Next question"; go.onclick = function () { S.i++; ask(); }; go.focus({ preventScroll: true });
  }
  function done() {
    var n = S.qs.length, r = S.right, k = kid(), stars = r >= n * .9 ? 3 : r >= n * .7 ? 2 : r >= n * .4 ? 1 : 0;
    if (S.t.daily) { k.daily[KEYSUB] = today(); k.dailyCount++; }
    var nb = []; if (r === n && n >= 10) award(k, "perfect", nb); nb = nb.concat(checkBadges(k)); saveAll(DB);
    track("ttp_done", { level: LV, subject: SUB, topic: S.t.id, score: r });
    var bn = function (id) { return BADGES.filter(function (b) { return b[0] === id; })[0]; };
    root.innerHTML = profileBar(home) + '<div class="ttp-card ttp-end"><div class="ttp-stars">' + [0, 1, 2].map(function (i) { return '<svg viewBox="0 0 24 24" class="' + (i < stars ? "on" : "") + '"><path d="m12 2 3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6z"/></svg>'; }).join("") + "</div><h2>" + r + " out of " + n + "</h2><p>" + (stars === 3 ? "Excellent work!" : stars === 2 ? "Good job! One more try for 3 stars?" : "Read the worked solutions, then try again.") + '</p><p class="ttp-earn">' + ICON.coin + " +" + S.coins + " coins" + (S.t.daily ? " (double coins for today’s challenge)" : "") + "</p>" +
      (nb.length ? '<div class="ttp-newb">' + nb.map(function (id) { var b = bn(id); return '<span>' + ICON.medal + "<b>New badge: " + b[1] + "</b><small>" + b[2] + "</small></span>"; }).join("") + "</div>" : "") +
      '<div class="ttp-act">' + (S.t.daily ? "" : '<button class="ttp-again">Practise again</button> ') + '<button class="ttp-back">Choose another topic</button></div><p class="ttp-note"><a href="' + root.dataset.report + '">Parent progress report →</a> · Need 1-to-1 help? <a href="' + root.dataset.tutor + '">Get free tutor profiles in 24 hours</a></p></div>';
    var ag = root.querySelector(".ttp-again"); if (ag) ag.onclick = function () { start(S.t); }; root.querySelector(".ttp-back").onclick = home;
  }
  home();

  function report(el) {
    var draw = function () {
      var k = kid(), LVN = { p3: "Primary 3", p4: "Primary 4", p5: "Primary 5", p6: "Primary 6 (PSLE)" }, SUBN = { maths: "Maths", science: "Science", english: "English" };
      var keys = Object.keys(k.stats).sort(), name = function (t) { return t === "mixed" ? "Mixed practice" : t === "paper" ? "Exam-style MCQ" : (G[t] ? G[t].name : t); };
      var top = profileBar(draw) + '<div class="ttp-card"><h2>' + esc(k.name) + '’s summary</h2><p class="ttp-sum">' + k.tot.n + " questions answered · " + (k.tot.n ? Math.round(100 * k.tot.r / k.tot.n) : 0) + "% correct · best streak " + k.best + (k.best === 1 ? " day" : " days") + "</p>" +
        '<div class="ttp-badges">' + BADGES.map(function (b) { var got = !!k.badges[b[0]]; return '<span class="' + (got ? "got" : "") + '" title="' + esc(b[2]) + '">' + ICON.medal + "<b>" + b[1] + "</b><small>" + b[2] + "</small></span>"; }).join("") + "</div></div>";
      if (!keys.length) { el.innerHTML = top + '<div class="ttp-card"><h2>No practice yet</h2><p>Once your child answers a few questions, this page shows their strong and weak topics.</p><p><a href="' + el.dataset.hub + '">Start practising →</a></p></div>'; return; }
      el.innerHTML = top + keys.map(function (ks) { var p = ks.split("-"), rows = Object.keys(k.stats[ks]).filter(function (t) { return t !== "mixed"; }).map(function (t) { var s = k.stats[ks][t]; return { t: name(t), m: mastery(t, s), pct: Math.round(100 * s.r / s.n), n: s.n, lvl: G[t] && !G[t].mcq && t.indexOf("en-") ? s.lvl : null }; }).sort(function (a, b) { return (a.m == null ? 101 : a.m) - (b.m == null ? 101 : b.m); });
        var weak = rows.filter(function (r) { return r.m != null && r.m < 60; }).map(function (r) { return r.t; });
        return '<div class="ttp-card"><h2>' + LVN[p[0]] + " " + SUBN[p[1]] + '</h2>' + (weak.length ? '<p class="ttp-sum"><b>Needs work:</b> ' + esc(weak.join(", ")) + "</p>" : "") + '<table class="ttp-rep"><tr><th>Topic</th><th>Mastery</th><th>Correct</th><th>Done</th></tr>' + rows.map(function (r) { var col = r.m == null ? "#cfdaf3" : r.m >= 80 ? "#16a34a" : r.m >= 60 ? "#f2b705" : "#dc2626";
          return "<tr><td>" + esc(r.t) + (r.lvl ? " <small>(level " + r.lvl + ")</small>" : "") + '</td><td><span class="ttp-pbar"><i style="width:' + (r.m || 0) + "%;background:" + col + '"></i></span> ' + (r.m == null ? "too few" : r.m + "%") + "</td><td>" + r.pct + "%</td><td>" + r.n + "</td></tr>"; }).join("") + "</table></div>"; }).join("") +
        '<p class="ttp-note"><button class="ttp-print" onclick="window.print()">Print this report</button> <button class="ttp-clear">Clear this child’s progress</button></p>';
      var c = el.querySelector(".ttp-clear"); if (c) c.onclick = function () { if (window.confirm("Clear all practice progress for " + kid().name + " on this device?")) { DB.kids[DB.cur] = blank(kid().name); saveAll(DB); draw(); } };
    };
    draw();
  }
})();
