## Direction

`static uint16_t seq;` inside the function is zero-initialized once and keeps its value between calls.

## Key idea

After 65535 a `uint16_t` wraps to 0 — that value has to be skipped.

## Near solution

`static uint16_t seq; if (++seq == 0) seq = 1; return seq;`
