---
title: "Table-driven CRC-32"
---

Write a table-driven **CRC-32** (Ethernet, ZIP):

```c
void crc32_init(void);                            /* fill the 256-entry table once */
uint32_t crc32(const uint8_t *data, size_t n);
```

The parameters: the reflected polynomial 0xEDB88320, initial value 0xFFFFFFFF, final XOR 0xFFFFFFFF.

- `crc32_init` computes, for each i from 0 to 255, 8 steps of `c = (c & 1) ? (c >> 1) ^ 0xEDB88320 : c >> 1` and stores
  the result in the table;
- `crc32` handles a byte with one lookup: `crc = table[(crc ^ byte) & 0xFF] ^ (crc >> 8)`.

The check vector: `"123456789"` → `cbf43926`.

```
1
123456789
```

Answer: `cbf43926`.
