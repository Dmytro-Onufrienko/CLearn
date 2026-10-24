## Direction

A constructor with an initialiser list: `Pid::Pid(double kp, …) : kp_(kp), ki_(ki), kd_(kd), min_(out_min), max_(out_max) {}`. The other fields already have values in the declaration.

## Key idea

The example's second value: error 5, integral 0.5 — because the first step saturated and undid its contribution (otherwise the integral would be 1.5), derivative (5 − 10) / 0.1 = −50: 10 + 0.25 − 5 = 5.25.

## Near solution

`if (out > max_) { out = max_; integral_ -= error * dt; } else if (out < min_) { out = min_; integral_ -= error * dt; }`
