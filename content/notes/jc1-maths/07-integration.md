---
title: "Integration"
seo_title: "JC1 Maths: Integration, Substitution, By Parts and Area Under a Curve"
description: "Free JC1 H1 and H2 Maths notes on integration: standard integrals, definite integrals, area under a curve, and (H2) integration by substitution and by parts."
short: "Standard integrals, area, substitution, by parts"
icon: "∫"
order: 7
date: 2026-12-04
---
## Key ideas: standard integrals

| f(x) | ∫ f(x) dx |
| --- | --- |
| xⁿ (n ≠ −1) | xⁿ⁺¹/(n + 1) + C |
| 1/x | ln\|x\| + C |
| eᵃˣ | eᵃˣ/a + C |
| sin ax | −cos ax / a + C |
| cos ax | sin ax / a + C |

- **Definite integral:** ∫ₐᵇ f(x) dx = F(b) − F(a).
- **Area under a curve** between x = a and x = b. Areas **below** the x-axis give **negative** integrals; take the modulus.

## Techniques (H2 only)

- **Recognising f′(x)[f(x)]ⁿ:** ∫ 2x(x² + 1)³ dx = (x² + 1)⁴/4 + C.
- **f′(x)/f(x):** ∫ 2x/(x² + 1) dx = ln(x² + 1) + C.
- **Substitution:** change the variable **and** the limits.
- **By parts:** ∫ u dv = uv − ∫ v du. Choose u to become simpler when differentiated (e.g. u = x, or u = ln x).

### Worked example: area

Area under y = x² from x = 0 to x = 3 = [x³/3]₀³ = **9 units²**

### Worked example: by parts (H2 only)

∫ x eˣ dx: u = x, dv = eˣ dx → **x eˣ − eˣ + C**

## Common mistakes

- Forgetting + C in indefinite integrals.
- Not changing limits when substituting.
- Adding signed areas above and below the axis.

## Try these

1. Find ∫ (3x² + 4x) dx.
2. Evaluate ∫₁² (2x − 1) dx.
3. Find the area bounded by y = x² − 4 and the x-axis.
4. Find ∫ x cos x dx. (H2)

<details class="note-ans"><summary>Show answers</summary><ol><li>x³ + 2x² + C</li><li>[x² − x]₁² = 2 − 0 = 2</li><li>The curve is below the axis between x = −2 and 2: |∫₋₂² (x² − 4) dx| = 32/3 units²</li><li>x sin x + cos x + C</li></ol></details>
