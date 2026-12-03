---
title: "Differential Equations (H2 only)"
seo_title: "JC2 H2 Maths: Solving First-Order Differential Equations"
description: "Free JC2 H2 Maths notes on differential equations: separating variables, general and particular solutions, forming equations from context, and families of solution curves."
short: "Separation of variables, particular solutions, modelling"
icon: "∂"
order: 7
date: 2026-12-04
---
This topic is in the **H2** syllabus.

## Key ideas

- **dy/dx = f(x):** integrate directly.
- **Separable:** dy/dx = f(x)g(y) → ∫ 1/g(y) dy = ∫ f(x) dx.
- **General solution** includes a constant C; a **particular solution** uses given conditions.
- **Modelling:** "rate of change is proportional to…" → dP/dt = kP, etc.

### Worked example: separable

dy/dx = 2xy, y = 3 when x = 0.
∫ (1/y) dy = ∫ 2x dx → ln|y| = x² + C → y = Ae^{x²}
y(0) = 3 → A = 3 → **y = 3e^{x²}**

### Worked example: modelling growth

A population grows at a rate proportional to its size: dP/dt = kP → **P = P₀e^{kt}**.
If it doubles in 5 years, k = (ln 2)/5 ≈ 0.139 per year.

## Common mistakes

- Forgetting the constant of integration.
- Dropping the modulus when integrating 1/y.

## Try these

1. Solve dy/dx = y/x, given y = 4 when x = 2 (x > 0).
2. Water leaks from a tank at a rate proportional to the volume V. Write a differential equation.
3. Solve dy/dx = e^{−y}, given y = 0 when x = 0.

<details class="note-ans"><summary>Show answers</summary><ol><li>ln y = ln x + C → y = Ax → y = 2x</li><li>dV/dt = −kV, k > 0</li><li>eʸ = x + 1 → y = ln(x + 1)</li></ol></details>
