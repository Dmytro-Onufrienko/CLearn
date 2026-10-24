## Direction

`constexpr int STEP = 512; constexpr int POINTS = 9;` and `static const int TABLE[POINTS] = { … };`.

## Key idea

`raw` does not exceed 4095, so `i = raw / STEP` is at most 7, and `TABLE[i + 1]` exists.

## Near solution

`int i = raw / STEP, d = raw - i * STEP; return TABLE[i] + (TABLE[i + 1] - TABLE[i]) * d / STEP;` and `static_assert(sizeof TABLE / sizeof TABLE[0] == POINTS);`.
