## Direction

As in the duplicates task: an index `k` of the last merged window and a pass over the rest.

## Key idea

The next window merges with `a[k]` if `next.start <= a[k].end`. Then the end is the **larger** of the two
ends (a nested window must not shrink it). Otherwise `a[++k] = next`.

## Near solution

`int k = 0; for (i = 1; i < n; i++) { if (a[i].start <= a[k].end) { if (a[i].end > a[k].end) a[k].end = a[i].end; } else a[++k] = a[i]; } return k + 1;`
