---
title: "A PID controller class"
---

The PID controller from level 7, now as a class: the gains, the limits and the state are in one object, and every
channel (roll, pitch, altitude) has its own. The declaration is in `pid.hpp` (do not change it). In `pid.cpp` define:

- the constructor — it stores the gains and the output limits;
- `update(setpoint, measured, dt)`:
  1. `error = setpoint - measured`; `integral_ += error * dt`;
  2. the derivative is `(error - prev_error_) / dt`, but on the first call (and after `reset`) it is 0;
  3. `out = kp * error + ki * integral_ + kd * derivative` — in exactly this order of terms;
  4. if `out` goes beyond the limits — clamp it **and** undo what was just added to the integral
     (`integral_ -= error * dt`), so the integral does not build up while the output is saturated;
  5. remember `error`, return `out`;
- `reset` — clears the integral and the error memory.

The first input line is `kp ki kd min max`, then `setpoint measured dt` or `reset`; the answers have three decimal
places.

```
2 0.5 0.1 -10 10
10 0 0.1
10 5 0.1
```

Answer:

```
10.000
5.250
```
