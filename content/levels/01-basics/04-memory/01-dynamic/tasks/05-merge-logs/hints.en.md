## Direction

Keep two indices, one in each log, and a third one for writing into the new array.

## Key idea

While neither log has ended, take the smaller of `a[i]` and `b[j]`. When one ends, copy the rest of the other.

## Near solution

`m[k++] = a[i] <= b[j] ? a[i++] : b[j++];` in a `while (i < na && j < nb)` loop, then two loops for the tails. Memory: `malloc((na + nb) * sizeof *m)`.
