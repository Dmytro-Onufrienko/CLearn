## Direction

The levels nest: the higher the level, the more actions from the start of the list `land beep log`. In a `switch` without `break` execution continues into the next branch — exactly what is needed here.

## Key idea

Order the branches from the highest level to the lowest: `default` (3 and above), `case 2`, `case 1`. After printing in every branch but the last — `[[fallthrough]];`. Handle levels ≤ 0 before the `switch`.

## Near solution

`if (level <= 0) { puts("none"); return; } switch (level) { default: printf("land "); [[fallthrough]]; case 2: printf("beep "); [[fallthrough]]; case 1: printf("log\n"); }`
