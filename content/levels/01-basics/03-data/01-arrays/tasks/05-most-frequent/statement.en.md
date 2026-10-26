---
title: "Most frequent signal level"
---

## What to do

Every second the receiver records the signal level, an integer from 0 to 99. Find the level that occurred most often
and how many times it occurred. The numbers themselves do not need to be stored: an array of 100 counters is enough,
where `count[v]` is how many times level v occurred.

## Input

The first line is an integer n (1 ≤ n ≤ 1 000 000). The second line has n integers separated by spaces, each from 0
to 99.

## Output

Two integers separated by a space: the most frequent level and the number of times it occurred. If several levels tie,
the smaller one.

## Example explained

The levels are `5 3 5 7 3 5 1`: 5 occurs 3 times, 3 twice, 7 and 1 once each. The answer is `5 3`.

## Edge cases

The hidden tests include a tie between several levels (the smaller wins), levels 0 and 99 and a single reading.
