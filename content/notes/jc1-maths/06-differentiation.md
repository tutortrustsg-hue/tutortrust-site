---
title: "Differentiation and Its Applications"
seo_title: "JC1 Maths: Differentiation Rules, Stationary Points, Rates of Change"
description: "Free JC1 H1 and H2 Maths notes on differentiation: standard derivatives, chain, product and quotient rules, stationary points, tangents and normals, and connected rates of change."
short: "Rules, stationary points, tangents, rates of change"
icon: "d"
order: 6
date: 2026-12-04
---
## Key ideas: standard derivatives

| y | dy/dx |
| --- | --- |
| xⁿ | nxⁿ⁻¹ |
| eˣ | eˣ |
| ln x | 1/x |
| sin x | cos x (x in **radians**) |
| cos x | −sin x |
| tan x | sec²x (H2) |

## Rules

- **Chain rule:** d/dx f(g(x)) = f′(g(x)) × g′(x)
- **Product rule:** (uv)′ = u′v + uv′
- **Quotient rule:** (u/v)′ = (u′v − uv′)/v²

## Applications

- **Stationary points:** dy/dx = 0. Use the **second derivative** (or a sign test): d²y/dx² < 0 → **maximum**; > 0 → **minimum**.
- **Tangent** at (x₁, y₁): y − y₁ = m(x − x₁), m = dy/dx. **Normal** gradient = −1/m.
- **Connected rates of change:** dV/dt = dV/dr × dr/dt.

### Worked example: stationary points

y = x³ − 6x² + 9x + 1 → dy/dx = 3x² − 12x + 9 = 3(x − 1)(x − 3).
At x = 1: y = 5, d²y/dx² = 6x − 12 = −6 → **maximum (1, 5)**.
At x = 3: y = 1, d²y/dx² = 6 → **minimum (3, 1)**.

### Worked example: chain and product rules

d/dx (3x² + 1)⁵ = 5(3x² + 1)⁴ × 6x = **30x(3x² + 1)⁴**
d/dx (x e²ˣ) = e²ˣ + 2x e²ˣ = **e²ˣ(1 + 2x)**

### Worked example: rates of change

A sphere's radius increases at 0.1 cm/s. Find the rate of increase of volume when r = 5 cm.
dV/dt = 4πr² × dr/dt = 4π(25)(0.1) = **10π ≈ 31.4 cm³/s**

## Common mistakes

- Using degrees in trigonometric calculus.
- Forgetting to multiply by the inner derivative in the chain rule.

## Try these

1. Differentiate ln(x² + 1).
2. Find the equation of the tangent to y = x² + 3x at x = 1.
3. Find the stationary point of y = x e⁻ˣ and its nature.

<details class="note-ans"><summary>Show answers</summary><ol><li>2x/(x² + 1)</li><li>Point (1, 4), gradient 5: y = 5x − 1</li><li>dy/dx = e⁻ˣ(1 − x) = 0 → x = 1, y = 1/e; d²y/dx² = e⁻ˣ(x − 2) = −1/e < 0 → maximum (1, 1/e)</li></ol></details>
