---
title: "Code for an old compiler"
---

## What to do

The certified compiler of an on-board computer supports **C89** only. The program in the starter is written in modern
C and does not build with `-std=c89`. Fix it so that it builds with `-std=c89` and does the same: computes the sum of
squares of the readings. The standard in this task is fixed: C89.

## Input

The first line is an integer n (1 ≤ n ≤ 10⁶). The second is n integer readings separated by spaces, each from −1000
to 1000.

## Output

One integer — the sum of squares of the readings.

## Example explained

1² + (−2)² + 3² = 1 + 4 + 9 = 14.

## Edge cases

A single zero reading; many readings of ±1000 — the sum reaches 10¹² and does not fit a 32-bit `long`, and C89 has no
`long long` yet.
