---
title: "Trigonometric Identities and Equations"
seo_title: "A-Maths: Trig Identities, Double Angles, R-Formula and Equations"
description: "Free A-Maths notes on trigonometric identities, addition and double angle formulae, the R-formula, proving identities and solving trig equations."
short: "Identities, addition and double angle formulae, R-formula, solving"
icon: "≡"
order: 9
date: 2026-12-03
updated: 2026-12-18
---
Identities are true for **all** angles; equations are true only for **some**. You'll use identities to rewrite expressions, prove results and solve equations.

## Key ideas

- sin²A + cos²A = 1; 1 + tan²A = sec²A; 1 + cot²A = cosec²A
- sin(A ± B) = sin A cos B ± cos A sin B
- cos(A ± B) = cos A cos B ∓ sin A sin B
- sin 2A = 2 sin A cos A; cos 2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A
- **R-formula:** a sin θ + b cos θ = R sin(θ + α), where R = √(a² + b²) and tan α = b/a (similar forms for cos).

### Worked example 1: solving an equation

Solve 2 sin x = 1 for 0° ≤ x ≤ 360°.

sin x = ½. Basic angle 30°; sin is positive in quadrants 1 and 2: **x = 30° or 150°**.

### Worked example 2: using an identity

Solve 2cos²x + 3 sin x = 3 for 0° ≤ x ≤ 360°.

2(1 − sin²x) + 3 sin x − 3 = 0 → 2sin²x − 3 sin x + 1 = 0 → (2 sin x − 1)(sin x − 1) = 0.
sin x = ½ or 1: **x = 30°, 90° or 150°**.

### Worked example 3: R-formula

Express 3 sin θ + 4 cos θ as R sin(θ + α) and find its maximum.

R = √(9 + 16) = 5; tan α = 4/3, so α = 53.1°. **5 sin(θ + 53.1°)**, maximum **5**.

## Proving identities

Start from the more complicated side, rewrite in sin and cos, and simplify until it matches the other side. Don't move terms across as in an equation.

## Common mistakes

- Dividing both sides by sin x or cos x and losing solutions.
- Giving only the calculator's first answer instead of all solutions in the range.
- Mixing degrees and radians in the answer.

## Frequently asked questions

### What is the R formula in trigonometry?

It rewrites a cos θ + b sin θ as a single wave: R cos(θ − α), where R = √(a² + b²) and tan α = b ÷ a. Similar forms are R sin(θ ± α) and R cos(θ ± α).

### How do you find R and α?

Expand R cos(θ − α) = R cos θ cos α + R sin θ sin α, compare coefficients with a cos θ + b sin θ to get R cos α = a and R sin α = b, then R = √(a² + b²) and tan α = b ÷ a.

### Why is the R formula useful?

It makes it easy to find the maximum and minimum values of an expression (R and −R) and to solve equations like 3 cos θ + 4 sin θ = 2.

## Try these

1. Solve tan x = √3 for 0° ≤ x ≤ 360°.
2. Prove that (1 − cos 2A)/sin 2A = tan A.
3. Find the maximum value of 5 cos θ − 12 sin θ.

<details class="note-ans"><summary>Show answers</summary><ol><li>60° or 240°</li><li>(1 − (1 − 2sin²A))/(2 sin A cos A) = 2sin²A/(2 sin A cos A) = sin A/cos A = tan A</li><li>R = √(25 + 144) = 13</li></ol></details>
