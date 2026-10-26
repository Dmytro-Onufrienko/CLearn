---
title: "Swap any type"
---

## What to do

In `swap.h` define a macro `SWAP(a, b)` that swaps the values of two variables of **any** same type: `int`, `double`,
pointers, structs. The macro must work as a single statement, including in `if (…) SWAP(u, v); else …`. The standard
in this task is fixed: C23.

## What is given

A hidden program includes `swap.h`, swaps a pair of `int`s, a pair of `double`s, two pointers to strings and — if the
flag is 1 — two structs `Point { int x, y; }` with the values `{1, 2}` and `{3, 4}` (otherwise it prints `kept`). Then
it prints all the variables. You do not need to read anything from the keyboard.

## Input

One line: two integers, two reals, two words (up to 15 characters) and a flag 0 or 1.

## Output

Four lines after the swap: two `int`s, two `double`s with two decimals, two words, the coordinates of the two points.
If the flag is 0, a line `kept` comes before them.

## Example explained

Each pair has swapped places: `3 4` → `4 3`, `1.5 -2.25` → `-2.25 1.50`, `alpha beta` → `beta alpha`; the flag is 1,
so the points are swapped too: `3 4 1 2`.

## Edge cases

The flag 0 (the `else` branch after `SWAP` must stay valid syntax), fractional values that a temporary of type `int`
would spoil.
