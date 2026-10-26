---
title: "Preflight check"
---

## What to do

Before take-off a flight controller polls its subsystems and gets a 32-bit failure mask: bit i is set if subsystem i
failed its check. The subsystems are numbered in an `enum`:

| Bit | Subsystem | Name | Critical |
|---|---|---|---|
| 0 | `SYS_GPS` | `gps` | yes |
| 1 | `SYS_IMU` | `imu` | yes |
| 2 | `SYS_BARO` | `baro` | no |
| 3 | `SYS_MAG` | `mag` | no |
| 4 | `SYS_RADIO` | `radio` | no |
| 5 | `SYS_BATTERY` | `battery` | yes |
| 6 | `SYS_MOTORS` | `motors` | yes |

Bits 7–31 match no known subsystem; a failure of an unknown subsystem counts as critical. Describe the names and the
criticality as tables with designated initializers (`[SYS_GPS] = …`), so they do not depend on the order of the `enum`,
and the flags with the type `bool`.

## Input

The first line is the number of checks n (1 ≤ n ≤ 10⁵). Then n lines, each with a failure mask in hex without `0x`
(from 0 to ffffffff).

## Output

One line for each mask:

- `GO` — no failures;
- `GO warn: <names>` — only non-critical subsystems failed;
- `NO-GO: <names>` — there is at least one critical failure.

The names are of all failed subsystems, separated by spaces, in bit order; if any of bits 7–31 is set, `unknown` is
added at the end.

## Example explained

`0` — no failures: `GO`. `c` = `1100` in binary: bits 2 and 3, the barometer and the magnetometer, both non-critical:
`GO warn: baro mag`. `21` = bits 0 and 5 — GPS and battery, critical: `NO-GO: gps battery`.

## Edge cases

All seven known bits, only unknown bits, bit 31, the highest known bit 6.
