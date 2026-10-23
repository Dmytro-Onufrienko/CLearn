---
title: "A packet as bytes"
---

A telemetry value is sent as a 32-bit unsigned number. For each of q numbers (given in hexadecimal) print its 4 bytes
in the order they lie in memory — two hex digits each, separated by spaces.

Use a `union` with the fields `uint32_t value` and `uint8_t bytes[4]`.

```
2
12345678
ff
```

Answer:

```
78 56 34 12
ff 00 00 00
```
