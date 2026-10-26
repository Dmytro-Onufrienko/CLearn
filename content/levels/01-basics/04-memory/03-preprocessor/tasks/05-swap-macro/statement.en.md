---
title: "Swap macro"
---

## What to do

In the header `swap.h`, define a macro `SWAP_INT(a, b)` that swaps the values of two `int` variables. The macro must
behave like one ordinary statement, including in an `if … else` without braces, and work with any variable names.

## What is given

A hidden program includes `swap.h` and for every pair `x y` runs:

```c
if (x > y)
    SWAP_INT(x, y);
else
    kept++;
int tmp = x;
SWAP_INT(tmp, y);
printf("%d %d %d\n", x, tmp, y);
```

At the end it prints `kept` and the number of pairs that were already in order. You do not read anything from the
keyboard.

## Input

The hidden program reads the first line — the number of pairs q (1 ≤ q ≤ 100), then q lines of two integers x and y
(from −10⁶ to 10⁶).

## Output

For every pair — a line of three numbers `x tmp y`. The last line is `kept` and a number.

## Example explained

The pair `5 2`: 5 > 2, so x and y are swapped — x = 2, y = 5. Then `tmp = 2`, and the second swap gives `tmp = 5`,
`y = 2`: the line `2 5 2`. The pair `1 9` is already in order, and `kept` grows.

## Edge cases

Equal values (no swap, `kept` grows). A macro in braces without `do … while (0)` does not compile before `else`, and
an inner variable named `tmp` clashes with the program's variable.
