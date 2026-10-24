## Direction

Little-endian: `p[0]` is the low byte, `p[3]` the high one.

## Key idea

Cast the byte to `uint32_t` before shifting: `(uint32_t)p[3] << 24`. Without the cast the byte becomes an `int`, and a shift into the sign bit is undefined behaviour.

## Near solution

`return (uint32_t)p[0] | (uint32_t)p[1] << 8 | (uint32_t)p[2] << 16 | (uint32_t)p[3] << 24;` and back: `p[i] = (uint8_t)(v >> (8 * i));`.
