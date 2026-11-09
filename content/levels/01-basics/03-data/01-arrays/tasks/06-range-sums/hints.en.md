## Direction

A separate loop per query is up to n · q = 10¹⁰ steps. Compute something once in advance.

## Key idea

`prefix[0] = 0, prefix[i + 1] = prefix[i] + a[i]` is the sum of the first i elements. Then the sum of
`a[l..r]` is `prefix[r + 1] - prefix[l]`.

## Near solution

One loop builds `prefix` (in `long long`!), the second: `out[i] = prefix[r[i] + 1] - prefix[l[i]];`.
