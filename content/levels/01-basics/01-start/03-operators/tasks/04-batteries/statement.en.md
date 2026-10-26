---
title: "Batteries in equal shares"
---

## What to do

n charged batteries arrived at the depot and are shared equally among k drones. How many batteries does each drone get,
and how many stay at the depot?

## Input

One line: two integers separated by a space — the number of batteries n (0 ≤ n ≤ 1 000 000 000) and the number of
drones k (1 ≤ k ≤ 1000).

## Output

Two integers separated by a space: how many batteries each drone gets and how many are left.

## Example explained

17 batteries for 5 drones: each gets 17 / 5 = 3 (integer division drops the fraction), 3 · 5 = 15 are handed out, and
17 % 5 = 2 are left. The answer is `3 2`.

## Edge cases

The hidden tests include fewer batteries than drones (each gets 0), zero batteries and a division with no remainder.
