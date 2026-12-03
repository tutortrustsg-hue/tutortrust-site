---
title: "Maclaurin Series (H2 only)"
seo_title: "JC2 H2 Maths: Maclaurin Series and Standard Expansions"
description: "Free JC2 H2 Maths notes on Maclaurin series: the general formula, standard series for eˣ, sin x, cos x, ln(1 + x) and (1 + x)ⁿ, combining series, and small-angle approximations."
short: "Standard series, combining, small-angle approximations"
icon: "∞"
order: 8
date: 2026-12-04
---
This topic is in the **H2** syllabus.

## Key ideas

**f(x) = f(0) + f′(0)x + f″(0)x²/2! + f‴(0)x³/3! + …**

| Function | Series | Valid for |
| --- | --- | --- |
| eˣ | 1 + x + x²/2! + x³/3! + … | all x |
| sin x | x − x³/3! + x⁵/5! − … | all x |
| cos x | 1 − x²/2! + x⁴/4! − … | all x |
| ln(1 + x) | x − x²/2 + x³/3 − … | −1 < x ≤ 1 |
| (1 + x)ⁿ | 1 + nx + n(n − 1)x²/2! + … | \|x\| < 1 (for non-integer n) |

**Small-angle approximations (x in radians):** sin x ≈ x, cos x ≈ 1 − x²/2, tan x ≈ x.

### Worked example: combining series

e^{2x} cos x up to x²:
(1 + 2x + 2x²)(1 − x²/2) = 1 + 2x + 2x² − x²/2 + … = **1 + 2x + (3/2)x²**

### Worked example: binomial series

(1 + x)^{−1/2} ≈ 1 − x/2 + (3/8)x², valid for |x| < 1.

## Common mistakes

- Using degrees instead of radians.
- Forgetting the range of validity.

## Try these

1. Expand ln(1 + 2x) up to x³ and state the range of validity.
2. Find the series for e^{x} sin x up to x³.
3. Use small angles to approximate (1 − cos x)/x² for small x.

<details class="note-ans"><summary>Show answers</summary><ol><li>2x − 2x² + (8/3)x³, valid for −1/2 < x ≤ 1/2</li><li>(1 + x + x²/2)(x − x³/6) = x + x² + x³/3</li><li>(x²/2)/x² = 1/2</li></ol></details>
