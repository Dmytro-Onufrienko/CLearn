## Direction

Sort the array (`qsort`), then look for the pair in one pass.

## Key idea

Two indices from the ends: if the sum is below the target, move the left one right; above, move the right one left. Each step rules out one element.

## Near solution

`size_t i = 0, j = n - 1; while (i < j) { int64_t s = (int64_t)a[i] + a[j]; if (s == target) return true; if (s < target) i++; else j--; }` — compute the sum in `int64_t`. Do not forget `n < 2`.
