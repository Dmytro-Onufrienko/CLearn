## Direction

Everything the statement describes — truncation, the terminator, returning the full length and `cap = 0` — one standard function already does.

## Key idea

`snprintf(buf, cap, …)` never writes more than `cap` bytes and returns the length it would have written without the limit. A zero-padded number is `%04`, and the format for `uint16_t` comes from `<inttypes.h>`: `PRIu16`.

## Near solution

`return snprintf(buf, cap, "%s-%04" PRIu16, unit, id);`
