---
title: "Q15 multiplication with saturation"
---

Q15 numbers are `int16_t`, the value is the integer / 32768. Write `int16_t q15_mul(int16_t a, int16_t b)`:

- the product in 32 bits, rounded to nearest: `(a·b + 16384) >> 15`;
- **saturation**: a result above 32767 becomes 32767, below −32768 becomes −32768.

The only case that needs saturation is `−1 × −1` (`−32768 × −32768`): the exact result +1 does not fit in Q15.

```
3
16384 16384
-32768 -32768
32767 32767
```

Answer:

```
8192
32767
32766
```
