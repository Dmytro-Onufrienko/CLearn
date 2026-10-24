#pragma once
#include <cstdint>
#include <string_view>

enum class Mode : std::uint8_t { Disarmed, Stabilize, Loiter, Rtl, Land };

std::string_view to_string(Mode m);       // "disarmed", "stabilize", "loiter", "rtl", "land"
bool can_switch(Mode from, Mode to);      // is the transition allowed?
