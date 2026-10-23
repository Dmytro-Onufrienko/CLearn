## Direction

An "arrived / missing" array takes O(n) memory. There is a way with one variable.

## Key idea

The sum 1 + 2 + … + n = n·(n+1)/2. Its difference from the sum of the received numbers is the missing number.

## Near solution

For n = 10⁶ the sum is about 5·10¹¹ — it does not fit in `int`; use `long long`: `(long long)n * (n + 1) / 2 - sum`.
