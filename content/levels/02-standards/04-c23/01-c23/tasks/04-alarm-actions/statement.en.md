---
title: "Alarm levels"
---

## What to do

A flight controller reacts to an alarm by level, and each higher level adds actions to the lower one:

| Level | Actions |
|---|---|
| 0 and below | `none` |
| 1 | `log` |
| 2 | `beep log` |
| 3 and above | `land beep log` |

Write a function that prints the actions for a level on one line. Do it with one `switch` where a higher level
deliberately "falls through" into the lower one, and mark each such transition with the C23 attribute
`[[fallthrough]]` — so both the reader and the compiler see that the `break` is left out on purpose. The standard in
this task is fixed: C23.

## What is given

```c
void alarm_actions(int level);
```

A hidden program calls the function for each level. You do not need to read anything from the keyboard.

## Input

The first line is the number of levels q (1 ≤ q ≤ 100). Then q lines, each with an integer from −100 to 100.

## Output

For each level, a line with the actions separated by spaces, as in the table.

## Example explained

Level 2 is `beep` and then everything level 1 does: `beep log`. Level 3 starts with `land` and then performs the
actions of levels 2 and 1.

## Edge cases

Level 0 and negative levels, levels above 3.
