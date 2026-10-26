---
title: "Migrating to C23"
---

## What to do

A program from a 2005 library counts how many readings fall into the allowed range [−100, 100]. It builds with
`-std=c99` and does not build with `-std=c23`. Fix the starter so that it builds and works the same with **both**
standards (the switch in the editor).

## Input

The first line is an integer n (1 ≤ n ≤ 10⁶). The second is n integer readings separated by spaces, each from −10⁶ to
10⁶.

## Output

One integer — the number of readings in the range [−100, 100], bounds included.

## Example explained

Of `-150 0 100 101 -100`, the readings 0, 100 and −100 fall into the range — three; the bounds count.

## Edge cases

No reading fits, a single reading.
