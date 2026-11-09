## Direction

The answer is the difference of two positions in the sorted array.

## Key idea

`lower_bound(v)` from the lesson gives the first index with `a[i] >= v`. The first index with `a[i] > y`
is `lower_bound(y + 1)`. How many elements lie between these positions?

## Near solution

`return lower_bound(a, n, y + 1) - lower_bound(a, n, x);` — values are at most 10⁹, so `y + 1` does not
overflow.
