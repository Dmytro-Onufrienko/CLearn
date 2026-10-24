---
title: "A float from a packet"
---

A sensor sends a `float` as four bytes in network order (**big-endian**). Write

```c
float float_from_be(const uint8_t bytes[4]);
```

that assembles the number: first 32 bits with shifts (the data's order), then the bits reinterpreted as a `float` via
`memcpy`. The result must not depend on the platform's byte order.

A hidden program prints each number with four decimals.

```
2
3f 80 00 00
42 c8 40 00
```

Answer:

```
1.0000
100.1250
```
