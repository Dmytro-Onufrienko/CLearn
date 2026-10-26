---
title: "Heading within 0…359"
---

## What to do

A gyroscope accumulates the heading without limits: after a few turns to the right it is 750°, to the left −90°. Write
a function that brings a heading into the range from 0 to 359 degrees. In C89 the sign of the remainder `%` for
negative numbers depended on the compiler, so the function must give the right answer under either rule.

## What is given

```c
int wrap_heading(long deg);
```

A hidden program calls the function for each heading and prints the result. You do not need to read anything from the
keyboard.

## Input

The first line is the number of headings q (1 ≤ q ≤ 100). Then q lines, each with an integer `deg` from −2·10⁹ to
2·10⁹.

## Output

For each heading, a line with a number from 0 to 359: the heading plus or minus a whole number of full turns.

## Example explained

370° is a full turn and 10° more: `10`. −90° is a quarter turn to the left, that is heading 270°.

## Edge cases

Multiples of 360 (positive and negative) give 0, heading −1 gives 359, values near ±2·10⁹.
