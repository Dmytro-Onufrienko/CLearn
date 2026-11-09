## Direction

The simplest way is to turn the time into seconds since the start of the day, add, and split it back.

## Key idea

Seconds of the day: `t.h * 3600 + t.m * 60 + t.s`. Add `seconds` and take the remainder of division by 86 400 (seconds in a day): the extra days disappear. The sum can reach 10⁹ + 86 400, which fits in an `int`, but `long long` is calmer.

## Near solution

`long long x = (t.h * 3600LL + t.m * 60 + t.s + seconds) % 86400; Clock r = { (int)(x / 3600), (int)(x % 3600 / 60), (int)(x % 60) }; return r;`
