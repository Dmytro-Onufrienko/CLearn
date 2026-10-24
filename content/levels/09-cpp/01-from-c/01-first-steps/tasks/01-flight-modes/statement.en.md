---
title: "Flight modes"
---

A flight controller has five modes (the header `modes.hpp`, do not change it):

```cpp
enum class Mode : std::uint8_t { Disarmed, Stabilize, Loiter, Rtl, Land };

std::string_view to_string(Mode m);
bool can_switch(Mode from, Mode to);
```

In `modes.cpp` write:

- `to_string` — the mode's name in lower case: `disarmed`, `stabilize`, `loiter`, `rtl`, `land`;
- `can_switch` — whether the switch is allowed. Switching to the same mode is always allowed. Otherwise:
  - from `Disarmed` — only to `Stabilize`;
  - from `Stabilize` — to any;
  - from `Loiter` — to any except `Disarmed`;
  - from `Rtl` — only to `Land` or `Loiter`;
  - from `Land` — only to `Disarmed`.

A hidden program reads pairs of names and prints the decision (it recognises the names through your `to_string`).

```
stabilize loiter
land stabilize
```

Answer:

```
stabilize -> loiter: ok
land -> stabilize: refused
```
