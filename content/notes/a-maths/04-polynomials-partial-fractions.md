---
title: "Polynomials and Partial Fractions"
seo_title: "A-Maths: Remainder and Factor Theorems, Cubic Equations, Partial Fractions"
description: "Free A-Maths notes on polynomial identities, the remainder and factor theorems, solving cubic equations, and partial fractions, with worked examples."
short: "Remainder and factor theorems, cubic equations, partial fractions"
icon: "P(x)"
order: 4
date: 2026-12-03
---
This topic is about dividing and factorising **polynomials** (expressions like x³ − 2x² + 4) and splitting fractions into simpler **partial fractions**.

## Key ideas

- **Remainder theorem:** when f(x) is divided by (x − a), the remainder is **f(a)**. For (ax − b), the remainder is f(b/a).
- **Factor theorem:** (x − a) is a factor of f(x) **if and only if f(a) = 0**.
- **Solving a cubic:** find one root by trial (try factors of the constant term), then divide to get a quadratic.
- **Identities:** if two polynomials are equal for all x, compare coefficients.

### Worked example 1: remainder

Find the remainder when f(x) = x³ − 4x² + x + 6 is divided by (x − 1).

f(1) = 1 − 4 + 1 + 6 = **4**.

### Worked example 2: solving a cubic

Solve x³ − 4x² + x + 6 = 0.

f(−1) = −1 − 4 − 1 + 6 = 0, so (x + 1) is a factor. Dividing: x³ − 4x² + x + 6 = (x + 1)(x² − 5x + 6) = (x + 1)(x − 2)(x − 3).
**x = −1, 2 or 3.**

## Partial fractions

| Denominator | Form |
| --- | --- |
| (x + a)(x + b) | A/(x + a) + B/(x + b) |
| (x + a)² | A/(x + a) + B/(x + a)² |
| (x + a)(x² + b) | A/(x + a) + (Bx + C)/(x² + b) |

If the numerator's degree is **not lower** than the denominator's, divide first (an improper fraction).

### Worked example 3

Express (5x + 1)/[(x + 1)(x − 1)] in partial fractions.

5x + 1 = A(x − 1) + B(x + 1). Let x = 1: 6 = 2B, so B = 3. Let x = −1: −4 = −2A, so A = 2.
**2/(x + 1) + 3/(x − 1)**

## Common mistakes

- Using f(−a) instead of f(a) for a factor (x − a).
- Missing the repeated-factor term B/(x + a)².
- Not dividing first when the fraction is improper.

## Try these

1. Find k if (x − 2) is a factor of x³ + kx² − 4x + 4.
2. Factorise 2x³ + x² − 13x + 6 completely.
3. Express 3/[x(x + 3)] in partial fractions.

<details class="note-ans"><summary>Show answers</summary><ol><li>8 + 4k − 8 + 4 = 0, so k = −1</li><li>f(2) = 16 + 4 − 26 + 6 = 0; 2x³ + x² − 13x + 6 = (x − 2)(2x² + 5x − 3) = (x − 2)(2x − 1)(x + 3)</li><li>1/x − 1/(x + 3)</li></ol></details>
