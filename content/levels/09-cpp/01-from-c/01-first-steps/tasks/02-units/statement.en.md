---
title: "Units"
---

Altitude in American charts is in feet, in a flight controller in metres. Unit mix-ups have already lost aircraft, so
every unit is a separate type (the header `units.hpp`, do not change it):

```cpp
struct Meters { double value; };
struct Feet { double value; };

Meters convert(Feet f);
Feet convert(Meters m);
void clamp(Meters &altitude, Meters low, Meters high);
```

In `units.cpp` write the two `convert` overloads (1 foot = 0.3048 m) and `clamp`, which **changes** the altitude passed
by reference so that it lies within `[low, high]`.

A hidden program runs the commands `ft X`, `m X` and `clamp X LOW HIGH`.

```
ft 1000
clamp 150 0 120
```

Answer:

```
1000 ft = 304.80 m
clamped: 120.00 m
```
