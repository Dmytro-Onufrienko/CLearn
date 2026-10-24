## Direction

Bit i of the window stands for number `highest − i`. A new highest number shifts all bits left by the difference.

## Key idea

Shifting a 64-bit number by 64 or more is undefined behaviour, so handle that case separately: window = 1.

## Near solution

`uint32_t off = r->highest - seq; if (off >= 64 || (r->window >> off & 1)) return false; r->window |= (uint64_t)1 << off; return true;`
