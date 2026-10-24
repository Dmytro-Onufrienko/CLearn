## Direction

`char *end; errno = 0; long v = strtol(s, &end, 10);` — `end` shows where reading stopped.

## Key idea

`end == s` means there were no digits. After the number skip spaces (`isspace`) and check that you reached `'\0'`.

## Near solution

Check the range twice: `errno == ERANGE` (did not fit in `long`) and `v < INT32_MIN || v > INT32_MAX` (fit in a 64-bit `long` but not in `int32_t`).
