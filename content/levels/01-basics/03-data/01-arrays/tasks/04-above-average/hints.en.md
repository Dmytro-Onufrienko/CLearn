## Direction

You need two passes over the array: the first computes the sum, the second compares each element with the mean.

## Key idea

The mean is a fraction, and integer division `sum / n` rounds toward zero, which is too large for negative sums. Compare without dividing: `a[i] > sum / n` is the same as `a[i] * n > sum`.

## Near solution

`long long s = 0; for (…) s += a[i]; for (…) if ((long long)a[i] * n > s) count++;`
