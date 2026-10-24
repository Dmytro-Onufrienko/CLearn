---
title: "Speeding up the telemetry processor"
---

The level's capstone task. A reading processor (`|x| ≤ 10000`, n from 1 to 10⁶) works correctly but slowly: for every
reading it recomputes the mean of all previous ones in `double` and copies the data.

The rule: reading `x[i]` (i ≥ 1) is an **alert** if it differs from the mean of **all previous** readings
(`x[0] … x[i−1]`) by more than `threshold`. The report is the number of alerts, the index of the first (or −1) and the
mean of all readings.

The header `analyze.h` (do not change it):

```c
typedef struct {
    size_t alerts;
    long first;
    double mean;
} Report;

void analyze(const int32_t *x, size_t n, int32_t threshold, Report *r);
```

Rewrite `analyze` so that the result is **the same** and the complexity is O(n) time and O(1) memory, with no
`float`/`double` in the loop (the mean at the end — once).

```
5 3
10 10 20 12 11
```

Answer: `alerts 1 first 2 mean 12.60`
