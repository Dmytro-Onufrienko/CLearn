## Direction

Split the string into parts: the prefix `-std=`, then `gnu`, `c` or `iso9899:`, then the number. `strncmp` checks the start of a string.

## Key idea

After `gnu` or `c` a short name remains: `89`, `9x`, `18`, `2x`… A table "short name → version" covers all aliases the same way for `c` and `gnu`.

## Near solution

`if (strncmp(flag, "-std=", 5)) return -1;` then `name = flag + 5`; for `gnu` — `*gnu = 1; name += 3;`, for `c` — `name += 1`; look `name` up in the table with `strcmp`.
