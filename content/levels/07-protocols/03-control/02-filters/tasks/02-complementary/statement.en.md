---
title: "A complementary angle filter"
---

The tilt angle is in hundredths of a degree. The gyro gives the angular rate (hundredths of a degree per second), the
accelerometer the angle. Write

```c
int32_t comp_filter(int32_t angle, int32_t gyro, int32_t acc_angle, int32_t dt_ms);
```

that returns the new angle **exactly** like this:

- the gyro prediction: `predicted = angle + gyro · dt_ms / 1000` (integer division);
- fusion with α = 0.98 in Q15 (`ALPHA = 32112`): `(ALPHA · predicted + (32768 − ALPHA) · acc_angle) >> 15` in 64 bits.

A hidden program starts from the first accelerometer angle and prints the angle after each sample (10 ms steps).

```
3 10
1000 0
1000 0
1000 0
```

Answer: `9 18 27`
