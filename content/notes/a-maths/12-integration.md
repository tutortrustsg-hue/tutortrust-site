---
title: "Integration and Its Applications"
seo_title: "A-Maths: Integration, Definite Integrals and Area Under a Curve"
description: "Free A-Maths notes on integration as the reverse of differentiation, standard integrals, definite integrals, finding a curve from its gradient, and areas."
short: "Standard integrals, definite integrals, finding curves, area under a curve"
icon: "∫"
order: 12
date: 2026-12-03
---
Integration reverses differentiation. It lets you find a curve from its gradient function and calculate **areas** under curves.

## Key ideas: standard integrals

| Function | Integral (+ c) |
| --- | --- |
| xⁿ (n ≠ −1) | xⁿ⁺¹/(n + 1) |
| (ax + b)ⁿ (n ≠ −1) | (ax + b)ⁿ⁺¹/[a(n + 1)] |
| sin x | −cos x |
| cos x | sin x |
| sec²x | tan x |
| eˣ | eˣ |
| 1/x | ln x (x > 0) |

- Don't forget the **+ c** for indefinite integrals.
- **Definite integral:** ∫ₐᵇ f(x) dx = F(b) − F(a).
- **Area** between a curve and the x-axis = ∫ f(x) dx; regions **below** the axis give negative values, so find them separately and take the magnitude.

### Worked example 1

Find ∫ (6x² − 4x + 1) dx.

= **2x³ − 2x² + x + c**

### Worked example 2: finding a curve

dy/dx = 3x² − 2 and the curve passes through (1, 4). Find the equation.

y = x³ − 2x + c; 4 = 1 − 2 + c, so c = 5. **y = x³ − 2x + 5**.

### Worked example 3: area

Find the area between y = x² and the x-axis from x = 0 to x = 3.

∫₀³ x² dx = [x³/3]₀³ = 9 − 0 = **9 units²**.

### Worked example 4: region below the axis

Find the total area between y = x(x − 2) and the x-axis from x = 0 to x = 3.

From 0 to 2 the curve is below the axis: ∫₀² (x² − 2x) dx = 8/3 − 4 = −4/3, so the area is 4/3.
From 2 to 3: ∫₂³ (x² − 2x) dx = (9 − 9) − (8/3 − 4) = 4/3.
**Total area = 8/3 units².**

## Common mistakes

- Forgetting + c, or not finding c when a point is given.
- Integrating straight across a region below the axis, so negative and positive parts cancel out.
- Forgetting to divide by a in ∫(ax + b)ⁿ dx.

## Try these

1. Find ∫ (2x + 1)³ dx.
2. Evaluate ∫₀^(π/2) cos x dx.
3. Find the area under y = 4 − x² between x = −2 and x = 2.

<details class="note-ans"><summary>Show answers</summary><ol><li>(2x + 1)⁴/8 + c</li><li>[sin x] from 0 to π/2 = 1</li><li>[4x − x³/3] from −2 to 2 = (8 − 8/3) − (−8 + 8/3) = 32/3 units²</li></ol></details>
