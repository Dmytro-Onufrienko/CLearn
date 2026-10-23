---
title: "Counter overflow"
---

An onboard counter has type `int16_t` (−32768 to 32767). The first line holds the number of readings n
(1 ≤ n ≤ 10⁵), the second n integers from −2000 to 2000. They are added one by one to a counter that starts at 0.

Print the number (from 1) of the first reading after which the sum would leave the `int16_t` range, or `none` if that
never happens.

```
4
30000 2000 1000 -5
```

Answer: `3` (30000 + 2000 + 1000 = 33000 > 32767).
