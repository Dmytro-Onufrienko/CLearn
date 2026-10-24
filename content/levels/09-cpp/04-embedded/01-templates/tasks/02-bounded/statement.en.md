---
title: "A bounded value"
---

Throttle is from 0 to 100 %, roll from −45° to 45°. Instead of checks all over the code, make a type that **cannot** go
out of bounds. In the file `bounded.hpp` write the template

```cpp
template <std::integral T, T Lo, T Hi>
class Bounded {
public:
    constexpr Bounded(long long v = Lo);          // clamps v into [Lo, Hi]
    constexpr T value() const;
    static constexpr T min();                     // Lo
    static constexpr T max();                     // Hi
    constexpr Bounded &operator+=(long long d);   // clamps the result
    constexpr Bounded &operator-=(long long d);   // clamps the result
};
```

- `static_assert(Lo <= Hi)` in the class;
- store **only** a value of type `T` (the hidden program checks `sizeof`);
- compute the sum in `long long` and only then clamp — otherwise a `uint8_t` overflows and "wraps around";
- everything `constexpr`: the hidden program checks the clamping already at compile time.

A hidden program drives `Bounded<std::uint8_t, 0, 100>` (throttle, initially 0) and `Bounded<int, -45, 45>` (roll,
initially −45) with the commands `name set|add|sub N`.

```
throttle add 30
throttle add 90
roll set 10
roll sub 100
```

Answer:

```
throttle 30
throttle 100
roll 10
roll -45
```
