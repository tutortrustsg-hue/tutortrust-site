---
title: "Probability of Combined Events"
seo_title: "Sec 4 Maths: Probability of Combined Events and Tree Diagrams"
description: "Free Sec 4 E-Maths notes on combined events: possibility diagrams, tree diagrams, independent events, with and without replacement, and mutually exclusive events."
short: "Possibility diagrams, tree diagrams, independent and mutually exclusive events"
icon: "⚂⚄"
order: 2
date: 2026-12-03
---
When two or more things happen, use a **possibility diagram** or a **tree diagram** to organise the outcomes.

## Key ideas

- **Multiply along the branches** of a tree diagram (A **and** B).
- **Add the results** of different paths (A **or** B, when they can't both happen).
- **Independent events:** one doesn't affect the other, so P(A and B) = P(A) × P(B).
- **Mutually exclusive events:** can't happen together, so P(A or B) = P(A) + P(B).
- **Without replacement:** the numbers in the second set of branches change.

### Worked example 1: two dice (possibility diagram)

Two fair dice are thrown. P(sum of 7)?

There are 36 equally likely outcomes; sum 7 occurs 6 ways: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). **P = 6/36 = 1/6**.

### Worked example 2: without replacement

A bag has 4 red and 6 blue balls. Two are taken without replacement. Find P(both red) and P(one of each).

- P(R, R) = 4/10 × 3/9 = **2/15**
- P(one of each) = P(R, B) + P(B, R) = 4/10 × 6/9 + 6/10 × 4/9 = 24/90 + 24/90 = **8/15**

### Worked example 3: "at least one"

The probability that it rains on any day is 0.3, independently. Find P(it rains on at least one of two days).

P(at least one) = 1 − P(no rain on both days) = 1 − 0.7 × 0.7 = **0.51**.

## Tips

- Check that each set of branches adds up to 1.
- "At least one" questions are usually quickest using 1 − P(none).
- Don't simplify fractions on the branches until the end if that makes arithmetic easier.

## Common mistakes

- Adding along branches instead of multiplying.
- Keeping the same denominator in "without replacement" questions.
- Counting only one order (R, B) when the question allows either order.

## Try these

1. A coin is tossed three times. Find P(exactly two heads).
2. From 5 boys and 3 girls, two are chosen at random. Find P(both girls).
3. P(A) = 0.6 and P(B) = 0.5, independent. Find P(neither A nor B).

<details class="note-ans"><summary>Show answers</summary><ol><li>HHT, HTH, THH: 3/8</li><li>3/8 × 2/7 = 6/56 = 3/28</li><li>0.4 × 0.5 = 0.2</li></ol></details>
