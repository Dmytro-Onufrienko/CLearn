---
title: "Launch report"
---

## What to do

Before launch the operator wants to see three values on separate lines: the drone number, the battery charge in
percent and the altitude of the launch point. Read them and print the report.

## Input

One line: three integers separated by spaces — the drone number (1 ≤ number ≤ 9999), the charge (0 ≤ charge ≤ 100) and
the altitude in metres (−500 ≤ altitude ≤ 10 000).

## Output

Exactly three lines:

1. `ID` and the number;
2. `BATTERY`, the charge and a `%` sign right after the number;
3. `ALT`, the altitude and ` m`.

To make `printf` print the percent sign itself, write two of them in the format string: `%%`.

## Example explained

The values read are 12, 87 and 120. The report: `ID 12`, then `BATTERY 87%`, then `ALT 120 m`, each on a new line, so
every `printf` needs a `\n` at the end.

## Edge cases

The hidden tests include a zero charge and a negative altitude (launch below sea level).
