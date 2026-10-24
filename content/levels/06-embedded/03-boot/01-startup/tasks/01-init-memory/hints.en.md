## Direction

A linker symbol is only an address: `&__data_start` is the start; the value of `__data_start` means nothing.

## Key idea

Two word loops: `while (dst < &__data_end) *dst++ = *src++;` and the same for `.bss`, writing zero.

## Near solution

The end is exclusive: the condition is `dst < &__data_end`, not `<=`. The linker aligns the boundaries to 4 bytes, so copying by words is fine.
