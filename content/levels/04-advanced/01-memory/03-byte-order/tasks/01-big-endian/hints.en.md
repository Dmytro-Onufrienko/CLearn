## Direction

The high byte comes first: `p[0]` goes to the highest position.

## Key idea

Cast each byte to the result type before shifting: `(uint32_t)p[0] << 24`.

## Near solution

`return (uint16_t)(p[0] << 8 | p[1]);` and `return (uint32_t)p[0] << 24 | (uint32_t)p[1] << 16 | (uint32_t)p[2] << 8 | p[3];`
