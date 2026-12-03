---
title: "Number Patterns and the General Term"
seo_title: "Sec 1 Maths: Number Patterns and General Term (nth Term) Notes"
description: "Free Sec 1 E-Maths notes on number sequences, finding the general term (nth term) of a linear sequence, and pattern diagrams, with practice."
short: "Sequences, the general term (nth term) and pattern diagrams"
icon: "1,4,9"
order: 7
date: 2026-12-03
---
A **sequence** is a list of numbers that follows a rule. In Sec 1 the key skill is writing the **general term**, a formula for the nth term, so you can find any term without listing them all.

## Linear sequences

A sequence with a **constant difference** between terms is linear. For 5, 9, 13, 17, … the difference is +4.

The general term of a linear sequence is:

**Tₙ = (difference) × n + (first term − difference)**

For 5, 9, 13, 17, …: Tₙ = 4n + (5 − 4) = **4n + 1**

Check: T₁ = 4(1) + 1 = 5 ✓, T₂ = 9 ✓

### Worked example 1

For 5, 9, 13, 17, …:

- Find T₂₀: 4(20) + 1 = **81**
- Is 150 a term? 4n + 1 = 150 gives n = 37.25. That isn't a whole number, so **150 is not a term**.

### Worked example 2: a decreasing sequence

20, 17, 14, 11, … has a difference of −3, so Tₙ = −3n + 23 = **23 − 3n**.

The first negative term: 23 − 3n < 0 means n > 7.67, so n = 8. T₈ = 23 − 24 = **−1**.

## Other sequences to recognise

| Sequence | Terms | General term |
| --- | --- | --- |
| Square numbers | 1, 4, 9, 16, … | n² |
| Cube numbers | 1, 8, 27, 64, … | n³ |
| Triangle numbers | 1, 3, 6, 10, … | n(n + 1)/2 |
| Multiply by the same number | 2, 6, 18, 54, … | each term × 3 |

## Pattern diagrams

Squares made from matchsticks in a row: 1 square uses 4 sticks, 2 squares use 7, 3 squares use 10. The difference is +3, so the number of sticks for n squares is **3n + 1**.

![Matchstick squares: 1 square uses 4 sticks, 2 squares use 7, 3 squares use 10](/images/notes/sec-1-e-maths/matchstick-pattern.svg)

## Common mistakes

- Using the difference as the whole formula: for 5, 9, 13, … the answer is 4n + 1, not 4n.
- Not checking the formula against the first two terms.
- Giving a decimal value of n. The term number must be a positive whole number.

## Try these

1. Write the next two terms of 2, 6, 18, 54, …
2. Find the general term of 7, 12, 17, 22, …
3. In the matchstick pattern above, how many squares can be made with exactly 100 sticks?

<details class="note-ans"><summary>Show answers</summary><ol><li>162, 486</li><li>Tₙ = 5n + 2</li><li>3n + 1 = 100, so n = 33 squares</li></ol></details>
