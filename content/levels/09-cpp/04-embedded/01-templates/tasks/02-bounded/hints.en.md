## Direction

One private function `static constexpr T clamp(long long v)` — the constructor, `+=` and `-=` all use it.

## Key idea

`v_ + d` for a `uint8_t` with `d = 200` no longer fits: turn `v_` into `long long`, add, clamp, and only then go back to `T`.

## Near solution

`constexpr Bounded &operator+=(long long d) { v_ = clamp(static_cast<long long>(v_) + d); return *this; }`
