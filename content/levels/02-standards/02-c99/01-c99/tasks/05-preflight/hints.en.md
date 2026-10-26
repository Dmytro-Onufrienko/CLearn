## Direction

Two tables indexed by the `enum` values: the name of each subsystem and whether it is critical. Read the mask as a hex `uint32_t` (`SCNx32` from `<inttypes.h>` or `%x` into an `unsigned`).

## Key idea

The designated initializer `[SYS_BATTERY] = "battery"` ties the name to the constant, not to a position, and elements not mentioned in `CRITICAL` are `false` automatically. Unknown bits are `failed >> SYS_COUNT`.

## Near solution

First one pass to find a critical failure (`(failed >> s & 1u) && CRITICAL[s]`, or `failed >> SYS_COUNT != 0`), then print `NO-GO:`/`GO warn:` and a second pass with the names.
