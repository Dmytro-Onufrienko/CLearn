## Direction

Assemble everything into `uint64_t v`: each field masked to its length, then shifted to its start bit; the bytes are `data[i] = v >> (8 * i)`.

## Key idea

A signed 13-bit field: `(uint16_t)altitude & 0x1FFF` — two's complement in 13 bits. Without the mask −1 sign-extends with ones up to bit 63.

## Near solution

`v = (speed & 0xFFF) | (uint64_t)((uint16_t)altitude & 0x1FFF) << 12 | (uint64_t)(mode & 7) << 25 | (uint64_t)armed << 28;`
