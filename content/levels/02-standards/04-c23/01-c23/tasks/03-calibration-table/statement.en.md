---
title: "A compile-time table"
---

A thermistor is connected to a 12-bit ADC (`raw` from 0 to 4095). The temperature in tenths of a degree is given by a
table of 9 points every 512 counts:

| `raw` | 0 | 512 | 1024 | 1536 | 2048 | 2560 | 3072 | 3584 | 4096 |
|---|---|---|---|---|---|---|---|---|---|
| °C × 10 | −400 | −210 | −80 | 30 | 140 | 260 | 400 | 580 | 850 |

Write `int calibrate(int raw)`: linear interpolation between neighbouring points with integer division:
`T[i] + (T[i+1] − T[i]) · (raw − 512·i) / 512`, where `i = raw / 512`.

Describe the step and the number of points as `constexpr` constants, and check with `static_assert` that the number of
points matches the table size. The standard in this task is fixed: C23.

```
2
256
2048
```

Answer:

```
-305
140
```
