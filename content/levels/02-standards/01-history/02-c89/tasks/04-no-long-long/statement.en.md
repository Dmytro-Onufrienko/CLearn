---
title: "A counter without long long"
---

## What to do

An on-board module collects pulse counter readings from several sensors and must send the exact total. The compiler is
C89 only: there is no `long long` yet, and `unsigned long` guarantees only 32 bits (up to 4,294,967,295). The total can
be larger. Compute it exactly without `long long`. The standard in this task is fixed: C89.

## Input

The first line is an integer n (1 ≤ n ≤ 10⁶). The second is n integer readings separated by spaces, each from 0 to
4·10⁹.

## Output

One integer — the exact total of the readings, without leading zeros.

## Example explained

100 + 200 + 300 = 600 — the total is small and fits any type. The second example shows why the task exists:
4·10⁹ + 4·10⁹ + 1 is larger than 2³², and a 32-bit counter would overflow.

## Edge cases

A total of zeros, a total larger than 2³², numbers that carry between the "low" and "high" parts, a total ending in
zeros.
