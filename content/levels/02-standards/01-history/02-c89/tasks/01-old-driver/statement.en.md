---
title: "An old driver"
---

## What to do

A sensor driver is written in K&R style: the functions are defined after `main`, without prototypes. A modern compiler
refuses to build it, and an old one did — and `average` returned garbage, because it was called as a function
returning `int`. Fix the program so that it builds with `-std=c89` and prints the correct mean. The standard in this
task is fixed: C89.

## Input

The first line is an integer n (1 ≤ n ≤ 100). The second is n integer readings separated by spaces, each from −10⁴ to
10⁴.

## Output

The arithmetic mean of the readings with two decimals.

## Example explained

(10 + 20 + 30 + 40) / 4 = 25, that is `25.00`.

## Edge cases

A single reading, negative readings, a mean with a fractional part.
