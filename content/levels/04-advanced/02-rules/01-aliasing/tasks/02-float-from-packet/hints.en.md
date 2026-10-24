## Direction

Two steps: bytes → a `uint32_t` in the right order, then `uint32_t` → `float`.

## Key idea

`memcpy(&f, bytes, 4)` would copy the bytes in the **platform's** order — on little-endian that gives a different number.

## Near solution

`uint32_t u = (uint32_t)bytes[0] << 24 | (uint32_t)bytes[1] << 16 | (uint32_t)bytes[2] << 8 | bytes[3]; float f; memcpy(&f, &u, sizeof f); return f;`
