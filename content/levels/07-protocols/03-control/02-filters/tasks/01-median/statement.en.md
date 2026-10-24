---
title: "A median filter"
---

Write `int16_t median5(const int16_t w[5])` — the median of five values (the third smallest). Do not change the array
`w`.

A hidden program slides a 5-sample window over a series and prints the median of each window.

```
7
10 11 250 12 11 -300 13
```

Answer: `11 12 12`.
