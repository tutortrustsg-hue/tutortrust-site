---
title: "Measurement and Uncertainties"
seo_title: "JC1 Physics: SI Units, Homogeneity and Propagation of Uncertainties"
description: "Free JC1 H1 and H2 Physics notes on measurement: SI base units, homogeneity of equations, systematic and random errors, accuracy and precision, and combining uncertainties."
short: "SI units, homogeneity, errors, combining uncertainties"
icon: "📏"
order: 1
date: 2026-12-04
---
## Key ideas

- **SI base quantities:** mass (kg), length (m), time (s), current (A), temperature (K), amount of substance (mol).
- **Homogeneity:** each term in a physically correct equation has the **same base units**. (A homogeneous equation may still be wrong, e.g. missing a constant.)
- **Systematic error:** same size and sign each time (e.g. zero error); affects **accuracy**. Not reduced by repeating.
- **Random error:** scatter in readings; affects **precision**. Reduced by **repeating and averaging**.

## Combining uncertainties

| Operation | Rule |
| --- | --- |
| y = a + b or a − b | **Δy = Δa + Δb** (add absolute uncertainties) |
| y = ab or a/b | **Δy/y = Δa/a + Δb/b** (add fractional uncertainties) |
| y = aⁿ | **Δy/y = n(Δa/a)** |

Give the uncertainty to **1 significant figure**, and the value to the **same decimal place**.

### Worked example

Mass m = 50.0 ± 0.5 g; volume V = 20.0 ± 0.4 cm³.
ρ = 50.0 ÷ 20.0 = 2.50 g/cm³
Δρ/ρ = 0.5/50.0 + 0.4/20.0 = 0.01 + 0.02 = 0.03
Δρ = 0.03 × 2.50 = 0.075 ≈ 0.08 → **ρ = (2.50 ± 0.08) g/cm³**

### Worked example: homogeneity

Check s = ut + ½at²: units of ut = (m/s)(s) = m; units of at² = (m/s²)(s²) = m. ✓ Homogeneous.

## Common mistakes

- Subtracting uncertainties when quantities are subtracted (always **add**).
- Quoting too many significant figures in the uncertainty.

## Try these

1. Find the base units of force.
2. A length is measured as 2.40 ± 0.02 m. What is the percentage uncertainty?
3. The radius of a sphere has a 2% uncertainty. What is the percentage uncertainty in its volume?
4. How can a zero error be corrected?

<details class="note-ans"><summary>Show answers</summary><ol><li>kg m s⁻²</li><li>0.02 ÷ 2.40 × 100% ≈ 0.83%</li><li>3 × 2% = 6%</li><li>Subtract the zero reading from every measurement (or recalibrate the instrument)</li></ol></details>
