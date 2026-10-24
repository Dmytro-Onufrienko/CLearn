## Direction

`(uint32_t)f` is not the bits but the **value** converted to an integer (2.5 → 2). The memory representation is what is needed.

## Key idea

`uint32_t u; memcpy(&u, &f, sizeof u);` — now `u` holds the same 32 bits.

## Near solution

`*sign = u >> 31; *exponent = (u >> 23) & 0xff; *mantissa = u & 0x7fffff;`
