---
title: "The Binomial Theorem"
seo_title: "A-Maths: Binomial Theorem, General Term and Specific Terms"
description: "Free A-Maths notes on the binomial theorem: expanding (a + b)ⁿ, binomial coefficients, the general term, and finding a specific or constant term."
short: "Expanding (a + b)ⁿ, nCr, the general term, constant terms"
icon: "ⁿCᵣ"
order: 5
date: 2026-12-03
updated: 2026-12-18
---
The binomial theorem expands powers of brackets, like (1 + 2x)⁶, without multiplying out by hand.

## Key ideas

- (a + b)ⁿ = aⁿ + ⁿC₁aⁿ⁻¹b + ⁿC₂aⁿ⁻²b² + … + bⁿ
- **General term:** T₍ᵣ₊₁₎ = ⁿCᵣ aⁿ⁻ʳ bʳ
- ⁿCᵣ = n! / [r!(n − r)!]. Your calculator has an nCr button.

### Worked example 1

Find the first three terms of (1 + 2x)⁶ in ascending powers of x.

= 1 + 6(2x) + 15(2x)² + … = **1 + 12x + 60x² + …**

### Worked example 2: a specific term

Find the coefficient of x³ in (2 − x)⁵.

T₍ᵣ₊₁₎ = ⁵Cᵣ 2⁵⁻ʳ(−x)ʳ. For x³, r = 3: ⁵C₃ × 2² × (−1)³ = 10 × 4 × (−1) = **−40**.

### Worked example 3: the term independent of x

Find the constant term in (x + 2/x)⁶.

T₍ᵣ₊₁₎ = ⁶Cᵣ x⁶⁻ʳ (2/x)ʳ = ⁶Cᵣ 2ʳ x⁶⁻²ʳ. Constant when 6 − 2r = 0, so r = 3: ⁶C₃ × 2³ = 20 × 8 = **160**.

## Common mistakes

- Forgetting to raise the coefficient: (2x)² = 4x², not 2x².
- Losing the negative sign in terms like (−x)ʳ.
- Using r instead of r + 1 when naming the term number.

## Frequently asked questions

### What is the general term of the binomial expansion?

For (a + b)ⁿ, the general term is Tᵣ₊₁ = ⁿCᵣ · aⁿ⁻ʳ · bʳ, for r = 0, 1, 2, …, n. Use it to find a specific term or the term independent of x.

### How do you find the term independent of x?

Write the general term, collect the powers of x, set the total power of x equal to 0, solve for r, then substitute r back into the general term.

### How many terms are in the expansion of (a + b)ⁿ?

There are n + 1 terms.

## Try these

1. Find the first three terms of (1 − 3x)⁵.
2. Find the coefficient of x² in (3 + x)⁴.
3. Find the term independent of x in (x² − 1/x)⁶.

<details class="note-ans"><summary>Show answers</summary><ol><li>1 − 15x + 90x²</li><li>⁴C₂ × 3² = 6 × 9 = 54</li><li>Power of x: 2(6 − r) − r = 12 − 3r = 0, so r = 4: ⁶C₄ × (−1)⁴ = 15</li></ol></details>
