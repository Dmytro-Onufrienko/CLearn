---
title: "Highest waypoint"
---

## What to do

A route consists of waypoints; each has a number and an altitude. Find the highest waypoint: there the drone is most
visible to radars. Describe a waypoint with the structure `struct waypoint { int id; int alt; }` and keep the best
waypoint as a whole structure.

## Input

The first line is an integer n (1 ≤ n ≤ 1 000 000), the number of waypoints. Then n lines: the waypoint number id
(1 ≤ id ≤ 1 000 000) and the altitude alt (−500 ≤ alt ≤ 10 000) in metres, separated by a space.

## Output

The number and the altitude of the highest waypoint separated by a space. If several are equally high, the one that
came first.

## Example explained

Waypoints: #1 at 120 m, #2 at 300 m, #3 at 300 m, #4 at 80 m. The greatest altitude 300 belongs to waypoints 2 and 3;
the first of them is #2, so the answer is `2 300`.

## Edge cases

The hidden tests include a single waypoint, all waypoints below sea level (negative altitudes) and the highest waypoint
last.
