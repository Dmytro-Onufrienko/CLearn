---
title: "Frame number"
---

## What to do

The drone camera labels every frame with a number and a channel. To keep the labels sorting the same way, the frame
number is always written with four digits and the channel with two, padded with zeros: `FRAME 0042 CH 03`.

## Input

One line: two integers separated by a space — the frame number f (0 ≤ f ≤ 9999) and the channel c (1 ≤ c ≤ 16).

## Output

One line `FRAME ffff CH cc`: the frame number with exactly four digits, the channel with exactly two, zero-padded.

In `printf` the field width goes between `%` and `d`: `%4d` pads the number with spaces to 4 characters, and `%04d`
pads it with zeros.

## Example explained

Frame 42 on channel 3: `%04d` turns 42 into `0042`, `%02d` turns 3 into `03`. The line is `FRAME 0042 CH 03`.

## Edge cases

The hidden tests include frame 0 (`0000`), frame 9999 (already four digits, nothing is added) and channel 16.
