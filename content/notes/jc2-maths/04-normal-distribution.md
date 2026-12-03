---
title: "The Normal Distribution"
seo_title: "JC2 Maths: Normal Distribution, Standardisation and Sums of Normals"
description: "Free JC2 H1 and H2 Maths notes on the normal distribution: standardising, finding probabilities and unknown parameters, and linear combinations of normal variables."
short: "Standardising, inverse problems, sums of normals"
icon: "🔔"
order: 4
date: 2026-12-04
---
## Key ideas

- X ~ N(μ, σ²): symmetrical, bell-shaped, mean = median = mode.
- **Standardise:** Z = (X − μ)/σ, Z ~ N(0, 1).
- **Linear combinations** of independent normal variables are normal:
  - E(aX + bY) = aE(X) + bE(Y)
  - Var(aX ± bY) = a²Var(X) + b²Var(Y) (variances **add** even for differences)
  - X₁ + X₂ (two observations) ≠ 2X: Var(X₁ + X₂) = 2σ², but Var(2X) = 4σ².

### Worked example: probability

X ~ N(50, 4²). P(X < 56) = P(Z < 1.5) ≈ **0.933**.
P(X > 45) = P(Z > −1.25) ≈ **0.894**.

### Worked example: inverse

Find a such that P(X < a) = 0.9: a = 50 + 1.2816 × 4 ≈ **55.1**

### Worked example: sum of two observations

X₁ + X₂ ~ N(100, 32). P(X₁ + X₂ < 105) ≈ **0.812**.

## Common mistakes

- Using σ² instead of σ when standardising.
- Writing Var(X − Y) = Var(X) − Var(Y).

## Try these

1. X ~ N(20, 9). Find P(17 < X < 26).
2. The masses of apples are N(150, 10²) grams. Find the probability that the total mass of 4 randomly chosen apples exceeds 620 g.
3. X ~ N(μ, 25) and P(X > 40) = 0.2. Find μ.

<details class="note-ans"><summary>Show answers</summary><ol><li>P(−1 < Z < 2) ≈ 0.819</li><li>Total ~ N(600, 400): P(T > 620) = P(Z > 1) ≈ 0.159</li><li>(40 − μ)/5 = 0.8416 → μ ≈ 35.8</li></ol></details>
