---
title: "A driver with an interface"
---

An altitude estimator should not know which barometer is on the board: a BMP280, an MS5611 or a stand-in in tests. The
interface and the class are in `baro.hpp` (do not change it):

```cpp
class Barometer {
public:
    virtual ~Barometer() = default;
    virtual std::optional<double> read_pa() = 0;
};

class AltitudeEstimator {
public:
    explicit AltitudeEstimator(Barometer &baro);
    std::optional<double> update();

private:
    Barometer &baro_;
    std::optional<double> ground_pa_;
};
```

In `altitude.cpp` write:

- the constructor stores the reference to the barometer;
- `update` reads the pressure **once**; a failed reading gives `std::nullopt`;
- the first successful reading is the ground pressure (`ground_pa_`); the altitude is
  `44330 * (1 - pow(p / ground, 1 / 5.255))` metres.

A hidden program plugs in a stand-in barometer that returns values from the input (`fail` is a failed reading) and
prints the altitudes with one decimal place.

```
101325 101200 fail 100900
```

Answer:

```
0.0 m
10.4 m
no data
35.4 m
readings 4
```
