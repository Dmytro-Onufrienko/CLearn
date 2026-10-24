#pragma once
#include <array>
#include <cstddef>
#include <cstdint>
#include <string_view>

#include "result.hpp"

struct Waypoint {
    std::int32_t lat, lon, alt;   // lat/lon in 1e-5 degrees, alt in metres
};

enum class State { Planning, Flying, Done, Returning };
enum class MissionError { UnknownCommand, BadArguments, WrongState, Full, BadIndex, Empty };

struct Status {
    State state;
    std::size_t current;   // the index of the waypoint being flown to
    std::size_t count;     // waypoints in the route
};

class Mission {
public:
    static constexpr std::size_t max_waypoints = 8;

    // One command line; the status after it, or why it was refused (the mission does not change then).
    Result<Status, MissionError> execute(std::string_view line);

private:
    std::array<Waypoint, max_waypoints> route_{};
    std::size_t count_ = 0;
    std::size_t current_ = 0;
    State state_ = State::Planning;
};
