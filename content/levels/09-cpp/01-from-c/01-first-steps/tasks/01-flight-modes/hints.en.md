## Direction

`switch (m)` with `case Mode::Disarmed:` and so on. A `std::string_view` is made straight from a string literal: `return "loiter";`.

## Key idea

First `if (from == to) return true;`, then `switch (from)` — one branch per mode, each with a condition on `to`.

## Near solution

`case Mode::Loiter: return to != Mode::Disarmed;` `case Mode::Rtl: return to == Mode::Land || to == Mode::Loiter;`
