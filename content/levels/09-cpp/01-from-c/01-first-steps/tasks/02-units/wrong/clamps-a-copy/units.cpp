#include "units.hpp"

Meters convert(Feet f) { return Meters{f.value * 0.3048}; }

Feet convert(Meters m) { return Feet{m.value / 0.3048}; }

void clamp(Meters &altitude_ref, Meters low, Meters high) {
    Meters altitude = altitude_ref;
    if (altitude.value < low.value) altitude = low;
    if (altitude.value > high.value) altitude = high;
}
