#pragma once

struct Meters { double value; };
struct Feet { double value; };

Meters convert(Feet f);                                  // 1 ft = 0.3048 m
Feet convert(Meters m);
void clamp(Meters &altitude, Meters low, Meters high);   // keeps altitude within [low, high]
