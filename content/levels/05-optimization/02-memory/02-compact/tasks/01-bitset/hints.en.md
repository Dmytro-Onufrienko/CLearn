## Direction

You need `(bits + 31) / 32` words; `calloc` zeroes them.

## Key idea

Flag i is bit `i % 32` in word `i / 32`: `b->words[i / 32] |= 1u << (i % 32)`. The `u` suffix is required for bit 31.

## Near solution

`bs_count` counts the ones in each word (`w &= w - 1` in a loop or `__builtin_popcount`).
