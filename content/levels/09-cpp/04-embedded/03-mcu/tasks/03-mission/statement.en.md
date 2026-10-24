---
title: "An on-board mission manager"
---

The level's capstone task. An on-board mission manager accepts text commands and keeps a route of up to 8 points and the
flight state — all **without the heap**. The headers `result.hpp` and `mission.hpp` (do not change them) describe
`Result<T, E>`, the types and the class:

```cpp
struct Waypoint { std::int32_t lat, lon, alt; };
enum class State { Planning, Flying, Done, Returning };
enum class MissionError { UnknownCommand, BadArguments, WrongState, Full, BadIndex, Empty };
struct Status { State state; std::size_t current; std::size_t count; };

class Mission {
public:
    static constexpr std::size_t max_waypoints = 8;
    Result<Status, MissionError> execute(std::string_view line);

private:
    std::array<Waypoint, max_waypoints> route_{};
    std::size_t count_ = 0;
    std::size_t current_ = 0;
    State state_ = State::Planning;
};
```

Write `Mission::execute` in `mission.cpp`. The words in a line are separated by one or more spaces, the numbers are
integers (`std::from_chars`). The checks go **in this order**:

1. an empty line or an unknown verb — `UnknownCommand`;
2. the wrong number of arguments or an argument that is not an integer — `BadArguments`;
3. the wrong state — `WrongState`: `add`, `remove`, `clear`, `start` only in `Planning`; `next`, `abort` only in
   `Flying`; `status` always;
4. the command itself:
   - `add LAT LON ALT` — a point at the end of the route; a full route — `Full`;
   - `remove I` — remove point `I`, the rest shift; no such point — `BadIndex`;
   - `clear` — empty the route;
   - `start` — an empty route — `Empty`; otherwise the state becomes `Flying`, the current point 0;
   - `next` — on to the next point; after the last one the state becomes `Done`;
   - `abort` — the state becomes `Returning`;
   - `status` — changes nothing.

Success is the `Status` after the command; on an error the mission does not change. No `std::vector`, `std::string`,
`new`: the hidden program counts heap allocations.

```
add 5045010 3052340 120
add 5045200 3052900 150
start
add 1 2 3
next
status
next
remove 0
```

Answer:

```
add 5045010 3052340 120: ok planning 0/1
add 5045200 3052900 150: ok planning 0/2
start: ok flying 0/2
add 1 2 3: error wrong-state
next: ok flying 1/2
status: ok flying 1/2
next: ok done 2/2
remove 0: error wrong-state
heap allocations 0
```
