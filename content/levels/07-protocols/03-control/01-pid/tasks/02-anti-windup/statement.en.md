---
title: "Protecting the integrator"
---

The same controller (`pid.h`), but the actuator is weak: the output is limited, and while it "hits" the limit the
integral must not grow. A step:

1. `e = setpoint − measured`; `d` as before (−kd · Δmeasurement, 0 on the first step);
2. a candidate `integral' = integral + ki · e`;
3. `u = (kp · e + integral' + d) >> 16`;
4. if `u > out_max` and `e > 0` **or** `u < out_min` and `e < 0`, the integral **does not change**, and
   `u = (kp · e + integral + d) >> 16`; otherwise `integral = integral'`;
5. clamp `u` to the limits and return it.

A hidden program gives a setpoint of 1000, then 0, and prints `u y` at each step. Compare: without the protection the
output stays near the upper limit long after the setpoint changes.
