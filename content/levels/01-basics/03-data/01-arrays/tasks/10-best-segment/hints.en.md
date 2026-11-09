## Direction

Trying all pairs (l, r) is O(n²). Think about the best segment that **ends** at position i.

## Key idea

The best segment ending at i is either `a[i]` alone or `a[i]` plus the best one ending at i − 1 (if that
one is positive). The answer is the maximum over all i.

## Near solution

`long long cur = a[0], best = a[0]; for (i = 1; i < n; i++) { cur = cur > 0 ? cur + a[i] : a[i]; if (cur > best) best = cur; }`
