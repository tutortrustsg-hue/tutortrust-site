---
title: "Sequences and Series (H2 only)"
seo_title: "JC1 H2 Maths: Arithmetic and Geometric Progressions, Sigma Notation"
description: "Free JC1 H2 Maths notes on sequences and series: arithmetic and geometric progressions, sum to infinity, sigma notation and the method of differences."
short: "AP, GP, sum to infinity, sigma notation"
icon: "Σ"
order: 4
date: 2026-12-04
---
This topic is in the **H2** syllabus.

## Key ideas

| | Arithmetic progression (AP) | Geometric progression (GP) |
| --- | --- | --- |
| nth term | uₙ = a + (n − 1)d | uₙ = arⁿ⁻¹ |
| Sum of n terms | Sₙ = n/2 [2a + (n − 1)d] | Sₙ = a(1 − rⁿ)/(1 − r), r ≠ 1 |
| Sum to infinity | — | S∞ = a/(1 − r), only if **\|r\| < 1** |

- **uₙ = Sₙ − Sₙ₋₁** (for n ≥ 2).
- **Sigma notation:** Σ r from r = 1 to n = n(n + 1)/2; Σ r² = n(n + 1)(2n + 1)/6.
- **Method of differences:** write each term as f(r) − f(r + 1) so that terms cancel.

### Worked example: AP

a = 5, d = 3.
u₂₀ = 5 + 19 × 3 = **62**
S₂₀ = 20/2 × (10 + 57) = **670**

### Worked example: GP

a = 8, r = 1/2.
u₆ = 8 × (1/2)⁵ = **0.25**
S∞ = 8 ÷ (1 − 1/2) = **16**

### Worked example: method of differences

Σ 1/(r(r + 1)) from r = 1 to n. Since 1/(r(r + 1)) = 1/r − 1/(r + 1), the sum telescopes to **1 − 1/(n + 1)**.

## Common mistakes

- Using S∞ when |r| ≥ 1.
- Off-by-one errors in the number of terms.

## Try these

1. An AP has first term 7 and 15th term 49. Find d and S₁₅.
2. A GP has first term 81 and common ratio 1/3. Find S∞.
3. Find Σ (2r + 1) from r = 1 to 10.

<details class="note-ans"><summary>Show answers</summary><ol><li>d = 3; S₁₅ = 15/2 × (7 + 49) = 420</li><li>81 ÷ (2/3) = 121.5</li><li>2(55) + 10 = 120</li></ol></details>
