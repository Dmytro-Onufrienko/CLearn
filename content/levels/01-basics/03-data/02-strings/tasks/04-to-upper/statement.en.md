---
title: "Upper case"
---

## What to do

The ground station protocol accepts commands only in capital Latin letters. Write a function that replaces the
lowercase Latin letters `a`…`z` in a string with capitals `A`…`Z` in place. All other characters (capitals, digits,
spaces, dashes) stay as they are.

## What is given

```c
void to_upper(char *s);
```

The hidden program reads a line, calls `to_upper` and prints the changed line. You do not need to read anything from
the keyboard — write only the function.

## Input

The function receives a string `s` ending with `'\0'`, up to 100 000 characters long: Latin letters, digits, spaces and
dashes. The hidden program reads the length from the first line and the string itself from the second (it may be
empty).

## Output

The function returns nothing; it changes the characters in `s`. The program prints the string after the call.

## Example explained

In `sokil-7 ready` the lowercase letters become capitals, while `-`, `7` and the space do not change:
`SOKIL-7 READY`.

## Edge cases

The hidden tests include an empty string, a string with no lowercase letter at all and the letters `a` and `z` (the ends
of the range).
