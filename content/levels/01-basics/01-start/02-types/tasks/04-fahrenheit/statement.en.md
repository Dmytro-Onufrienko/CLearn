---
title: "Temperature for the manual"
---

## What to do

The manual of an imported battery gives the temperature limits in degrees Fahrenheit. Convert a temperature from
degrees Celsius: F = C · 9 / 5 + 32.

## Input

One real number C (−60 ≤ C ≤ 60), the temperature in degrees Celsius. It may have a fractional part, for example
`-12.5`.

## Output

The temperature in degrees Fahrenheit with one digit after the point (`%.1f`).

## Example explained

25 · 9 / 5 + 32 = 45 + 32 = 77, with one digit — `77.0`.

## Edge cases

The hidden tests include negative temperatures, fractional values and −40 (the same number on both scales).
