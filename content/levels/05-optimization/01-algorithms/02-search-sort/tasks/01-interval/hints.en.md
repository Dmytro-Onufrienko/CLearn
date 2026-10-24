## Direction

Find the last i with `x[i] ≤ v` by binary search.

## Key idea

Start with the bounds `[0, n − 1)`: then the result never exceeds `n − 2` on its own. The equality `x[i] == v` belongs to interval i.

## Near solution

`size_t lo = 0, hi = n - 1; while (hi - lo > 1) { size_t mid = lo + (hi - lo) / 2; if (x[mid] <= v) lo = mid; else hi = mid; } return lo;`
