---
title: "Charge percentage"
---

## What to do

The battery controller knows how many milliamp-hours (mAh) are left and what the full capacity is. Show the charge in
whole percent with the fractional part dropped, the way the remote's screen shows it.

## Input

One line: two integers separated by a space — the remaining charge r and the full capacity c in mAh
(1 ≤ c ≤ 20 000, 0 ≤ r ≤ c).

## Output

One integer: r · 100 / c with the fractional part dropped.

## Example explained

1850 · 100 = 185 000, 185 000 / 2200 = 84.09…, the whole part is `84`. If you divide 1850 / 2200 first, integer
division gives 0 and the result is 0.

## Edge cases

The hidden tests include an empty (0) and a full (100) battery and a remainder one less than the capacity (99, not 100).
