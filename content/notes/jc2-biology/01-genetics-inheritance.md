---
title: "Genetics and Inheritance"
seo_title: "JC2 Biology: Dihybrid Crosses, Linkage and the Chi-Squared Test"
description: "Free JC2 H1 and H2 Biology notes on inheritance: monohybrid and dihybrid crosses, codominance, sex linkage, gene linkage, epistasis and the chi-squared test with a worked example."
short: "Dihybrid crosses, linkage, chi-squared test"
icon: "🧬"
order: 1
date: 2026-12-04
---
Check your school's syllabus for which parts apply to H1.

## Key ideas

- **Dihybrid cross** of two heterozygotes (AaBb × AaBb) with **unlinked** genes gives a **9 : 3 : 3 : 1** phenotypic ratio, due to **independent assortment**.
- **Codominance:** both alleles expressed in the heterozygote (e.g. blood group AB).
- **Sex linkage:** genes on the **X chromosome**; males (XY) express recessive X-linked alleles more often.
- **Linkage:** genes on the **same chromosome** tend to be inherited together; **recombinants** appear only through **crossing over**, so ratios differ from 9 : 3 : 3 : 1.
- **Epistasis:** one gene affects the expression of another (modified ratios such as 9 : 3 : 4).

## The chi-squared (χ²) test

**χ² = Σ (O − E)² / E**, with **degrees of freedom = number of classes − 1**.
If χ² is **less than** the critical value (p = 0.05), the difference between observed and expected is **not significant**: it is due to **chance**.

### Worked example

A dihybrid cross gives 160 offspring. Expected 9 : 3 : 3 : 1 → **90 : 30 : 30 : 10**. Observed: **95 : 28 : 27 : 10**.

| Class | O | E | (O − E)²/E |
| --- | --- | --- | --- |
| 1 | 95 | 90 | 0.278 |
| 2 | 28 | 30 | 0.133 |
| 3 | 27 | 30 | 0.300 |
| 4 | 10 | 10 | 0 |

χ² ≈ **0.711**, df = 3. Critical value (p = 0.05) = **7.815**.
0.711 < 7.815 → **not significant**; the results fit a 9 : 3 : 3 : 1 ratio (genes likely **unlinked**).

## Common mistakes

- Using percentages instead of actual numbers in χ².
- Saying the test "proves" a hypothesis (it shows whether the data are **consistent** with it).

## Try these

1. What ratio do you expect from AaBb × aabb with unlinked genes?
2. Why do linked genes give fewer recombinant offspring than expected?
3. A monohybrid cross gives 72 dominant : 28 recessive (expected 3 : 1). Find χ².

<details class="note-ans"><summary>Show answers</summary><ol><li>1 : 1 : 1 : 1</li><li>Recombinants only arise when crossing over occurs between the two loci, which doesn't happen in every meiosis</li><li>E = 75 and 25: χ² = 9/75 + 9/25 = 0.48 (not significant; critical value 3.841 for df = 1)</li></ol></details>
