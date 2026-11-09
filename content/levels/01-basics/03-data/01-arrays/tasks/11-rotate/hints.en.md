## Direction

First reduce k: rotating by n brings the array back.

## Key idea

Reversals! Reverse the whole array, then the first k elements and the remaining n − k separately. Each
reversal swaps pairs from both ends.

## Near solution

`k %= n; reverse(a, 0, n - 1); reverse(a, 0, k - 1); reverse(a, k, n - 1);` — where `reverse(a, i, j)` swaps `a[i]` with `a[j]` while `i < j`.
