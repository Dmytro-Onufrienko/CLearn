---
title: "A fixed-point PID"
---

The header `pid.h` (do not change it) describes a controller with Q16.16 gains. In `pid.c` implement:

```c
void pid_init(Pid *p, int32_t kp, int32_t ki, int32_t kd, int32_t out_min, int32_t out_max);
int32_t pid_step(Pid *p, int32_t setpoint, int32_t measured);
```

Compute a step **exactly** like this (products in 64 bits, an arithmetic shift):

1. `e = setpoint − measured`;
2. `d = −kd · (measured − prev_measured)`, with `d = 0` on the first step; remember `measured`;
3. `integral += ki · e`;
4. `u = (kp · e + integral + d) >> 16`, clamp to `[out_min, out_max]` and return it.

A hidden program controls a simple plant (`y += (u − y) / 4`) and prints `u y` at each step. The first input line is
`kp ki kd out_min out_max steps`, the second the setpoints.

```
32768 6554 3277 -2000 2000 3
1000 1000 1000
```

Answer:

```
600 150
602 263
621 352
```
