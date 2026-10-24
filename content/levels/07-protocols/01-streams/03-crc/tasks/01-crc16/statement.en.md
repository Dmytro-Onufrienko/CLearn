---
title: "Bitwise CRC-16/CCITT"
---

Write `uint16_t crc16(const uint8_t *data, size_t n)` — **CRC-16/CCITT-FALSE**: polynomial 0x1021, initial value
0xFFFF, no reflection, no final XOR. Compute it bit by bit: for each byte `crc ^= byte << 8`, then 8 times: if the high
bit is set, `(crc << 1) ^ 0x1021`, otherwise `crc << 1`, truncated to 16 bits.

The check vector: `"123456789"` → `29b1`.

A hidden program computes the CRC of lines.

```
2
123456789

```

Answer:

```
29b1
ffff
```
