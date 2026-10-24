## Direction

The frame order is fixed: index 5 is `lr`, 6 is `pc`, 7 is `xpsr`.

## Key idea

`lr & ~1u` drops the Thumb bit; `xpsr & 0x3F` is the exception number; `(exc_return >> 2) & 1` tells which stack.

## Near solution

`printf("fault pc=%08lx lr=%08lx exception %lu stack %s %s\n", (unsigned long)frame[6], (unsigned long)(frame[5] & ~1u), (unsigned long)(frame[7] & 0x3F), (exc_return & 4) ? "PSP" : "MSP", (frame[7] >> 24 & 1) ? "thumb" : "no-thumb");`
