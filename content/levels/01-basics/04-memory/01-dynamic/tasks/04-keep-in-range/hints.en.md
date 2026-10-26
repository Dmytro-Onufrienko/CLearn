## Direction

The size of the new array is known only after you count how many values fit.

## Key idea

Two passes: the first counts, then `malloc(k * sizeof *out)`, the second copies. The size is in bytes, so multiply by `sizeof`.

## Near solution

First loop: `if (a[i] >= lo && a[i] <= hi) k++;`. If `k == 0` — `*count = 0; return NULL;`. Otherwise allocate `out` and in a second identical loop write `out[j++] = a[i]`.
