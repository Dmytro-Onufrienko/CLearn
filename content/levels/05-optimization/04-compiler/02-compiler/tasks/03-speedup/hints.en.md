## Direction

The mean of the previous readings is `sum / i`. Keep `sum` as a running total instead of a loop at every step.

## Key idea

The division can go: `|x[i] − sum/i| > T` ⇔ `|x[i]·i − sum| > T·i`. Everything is integer: `x[i]·i` reaches 10¹⁰, hence `int64_t`.

## Near solution

`int64_t sum = x[0]; for (size_t i = 1; i < n; i++) { int64_t d = (int64_t)x[i] * i - sum; if (d < 0) d = -d; if (d > (int64_t)threshold * i) { … } sum += x[i]; } r->mean = (double)sum / n;`
