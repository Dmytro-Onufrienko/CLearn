A forgotten `break` is a classic C bug: execution goes into the next branch, which here reads the same
union as flags — a voltage turns into "status flags". `-Wimplicit-fallthrough` (part of `-Wextra`) warns about it.
MISRA C requires a `break` at the end of every branch and a mandatory `default`. Here `default` is not a
formality: protocols evolve, and a station that crashes on an unknown type stops working after the first drone
firmware update.
