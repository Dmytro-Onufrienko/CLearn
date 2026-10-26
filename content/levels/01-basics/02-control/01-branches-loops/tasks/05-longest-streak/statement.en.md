---
title: "Longest streak"
---

## What to do

A thrust sensor sends readings; a positive reading means the motor is pulling. Find the longest streak of positive
readings in a row: this is how long the motor ran without a break.

## Input

The first line is an integer n (1 ≤ n ≤ 1 000 000), the number of readings. The second line has n integers separated
by spaces, each from −1000 to 1000.

## Output

One integer: the length of the longest streak of positive (greater than 0) readings in a row. If there are no positive
readings, `0`.

## Example explained

The readings are `3 5 -1 2 4 6 0 7`. Streaks of positives: `3 5` (length 2), `2 4 6` (3), `7` (1). The longest is 3.

## Edge cases

The hidden tests include all readings positive (the streak ends together with the data), no positive readings at all and
the longest streak at the very end.
