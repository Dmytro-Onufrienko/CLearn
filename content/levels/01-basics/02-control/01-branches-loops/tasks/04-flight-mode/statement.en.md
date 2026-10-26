---
title: "Flight mode"
---

## What to do

The autopilot sends the flight mode as a code. Translate every code into the mode name for the operator's screen. A
`switch` is convenient here.

| Code | Name |
|---|---|
| 0 | `IDLE` |
| 1 | `TAKEOFF` |
| 2 | `HOVER` |
| 3 | `LAND` |
| anything else | `UNKNOWN` |

## Input

The first integer q (1 ≤ q ≤ 100 000) is the number of codes. Then q integers separated by spaces or newlines, each from
−1000 to 1000.

## Output

q lines in the same order as the codes: the code, a space and the mode name, for example `1 TAKEOFF`.

## Example explained

The codes are 1, 2, 3 and 7. The first three are in the table — `1 TAKEOFF`, `2 HOVER`, `3 LAND`; code 7 is not — `7 UNKNOWN`.

## Edge cases

The hidden tests include negative codes and code 0.
