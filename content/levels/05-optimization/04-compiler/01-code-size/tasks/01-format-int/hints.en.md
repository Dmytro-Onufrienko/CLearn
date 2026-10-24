## Direction

Digits come out from the end (`v % 10`), so write them into a temporary buffer backwards, then copy them.

## Key idea

`-v` for −2147483648 overflows `int32_t`. Switch to an unsigned magnitude: `uint32_t u = v < 0 ? 0u - (uint32_t)v : (uint32_t)v;`.

## Near solution

`do { tmp[k++] = '0' + u % 10; u /= 10; } while (u);` — the `do` gives a digit for zero too. Then the sign, the digits in reverse order, and `'\0'`.
