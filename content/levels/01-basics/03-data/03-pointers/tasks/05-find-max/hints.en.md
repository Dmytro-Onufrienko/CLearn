## Direction

Remember not the maximum's value but a pointer to it; at the start it points to the first element.

## Key idea

Compare `a[i] > *best` and move `best = &a[i]` (or `best = a + i`). A strict `>` keeps the first among equals. Do not start from "maximum = 0": all numbers may be negative.

## Near solution

`int *best = a; for (int i = 1; i < n; i++) if (a[i] > *best) best = &a[i]; return best;`
