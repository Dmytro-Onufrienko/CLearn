## Direction

Split the line into words in a `std::array<std::string_view, 8>` with a counter — like `split` from the command task, but without `std::vector`.

## Key idea

A table of verbs `{name, number of arguments, required state}` removes most `if`s: steps 1–3 become the same for every command, and only the action stays separate.

## Near solution

After the checks: `if (verb == "add") { if (count_ == max_waypoints) return R::fail(MissionError::Full); route_[count_++] = Waypoint{a[0], a[1], a[2]}; } …` and at the end `return Status{state_, current_, count_};`.
