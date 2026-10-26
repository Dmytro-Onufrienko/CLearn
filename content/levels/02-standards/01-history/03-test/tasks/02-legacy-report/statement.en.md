---
title: "A report from an old module"
---

## What to do

An archived reporting module is written in K&R style: functions without prototypes are defined after `main`, and the
standard line prints `__STDC_VERSION__`, which C89 does not have. A modern compiler with `-std=c89` does not build the
starter. Fix it so that it builds with `-std=c89` and prints the right report. The standard in this task is fixed: C89.

## Input

The first line is two integers: the number of readings n (1 ≤ n ≤ 10⁵) and the limit t (from −10⁴ to 10⁴). The second
line is n integer readings separated by spaces, each from −10⁴ to 10⁴.

## Output

Four lines:

- `standard C89` — the program finds the standard itself: if `__STDC_VERSION__` is defined, it prints its value,
  otherwise `C89`;
- `mean <mean>` — with two decimals;
- `floor <⌊sum / n⌋>` — the mean rounded **down**;
- `above <count>` — how many readings are strictly greater than the limit.

## Example explained

The readings −3, −2 and 4, the limit 0: the sum is −1, the mean −1 / 3 ≈ −0.33; rounded down it is −1 (not 0, which
division `/` dropping the fraction would give). Only the reading 4 is greater than 0.

## Edge cases

A single reading, a sum divisible by n, a negative sum with a fractional part, all readings equal to the limit.
