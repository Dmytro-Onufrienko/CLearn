---
title: "The bits of a float"
---

A 32-bit `float` (IEEE 754) consists of a sign bit (bit 31), 8 exponent bits (bits 23–30) and 23 mantissa bits (bits
0–22). Write

```c
void float_bits(float f, unsigned *sign, unsigned *exponent, uint32_t *mantissa);
```

that splits `f` into these fields (the exponent as stored, with the bias of 127). Get the bits **legally** — with
`memcpy` into a `uint32_t`, not by casting a pointer.

```
3
1
-2.5
0.15625
```

Answer:

```
0 127 000000
1 128 200000
0 124 200000
```
