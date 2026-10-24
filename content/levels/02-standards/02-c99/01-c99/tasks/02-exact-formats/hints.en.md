## Direction

`<inttypes.h>` defines the macros `PRIu64`, `PRId8`, `PRIu16`, `PRId32` — strings with the right format.

## Key idea

Adjacent strings are glued together: `"t=%" PRIu64 " temp=%" PRId8` is one format.

## Near solution

`printf("t=%" PRIu64 " temp=%" PRId8 " v=%" PRIu16 " alt=%" PRId32 "\n", timestamp_us, temperature, voltage_mv, altitude_cm);` The voltage is unsigned: with a signed format 40000 turns into a negative number.
