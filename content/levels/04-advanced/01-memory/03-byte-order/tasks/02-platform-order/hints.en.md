## Direction

Store 1 in a `uint16_t` and look at its first byte through `unsigned char` (or `memcpy`).

## Key idea

`unsigned char` may read any object — this does not break the aliasing rules.

## Near solution

`uint16_t one = 1; unsigned char first; memcpy(&first, &one, 1); return first ? "little" : "big";` and `swap32`: `v >> 24 | (v >> 8 & 0xff00) | (v << 8 & 0xff0000) | v << 24`.
