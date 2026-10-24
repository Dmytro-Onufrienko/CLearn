---
title: "A Q16.16 filter"
---

Exponential smoothing of readings (`|x| ≤ 10000`, n from 1 to 10⁶) in Q16.16. Write

```c
int32_t ema_q16(const int32_t *x, size_t n, int32_t alpha);
```

where `alpha` is the coefficient in Q16.16 (from 0 to 65536, i.e. 0 to 1.0). Compute **exactly** like this:

- `y = x[0] << 16`;
- for each next one: `y += ((x[i] << 16) − y) · alpha >> 16` — the product in 64 bits, an arithmetic shift;
- return `y`.

No `float`. A hidden program prints `y` and its value with four decimals.

```
3 32768
0 100 100
```

Answer: `4915200 75.0000` (α = 0.5: 0 → 50 → 75).
