---
title: "Validating an incoming packet"
---

A packet from the radio link:

| Bytes | Field |
|---|---|
| 0 | sync byte `0xAA` |
| 1 | type, from 1 to 5 |
| 2–3 | data length L, big-endian |
| 4 … 4+L−1 | data |
| last | checksum: XOR of **all** preceding bytes |

The header `packet.h` (do not change it):

```c
enum { PKT_OK, PKT_TOO_SHORT, PKT_BAD_SYNC, PKT_BAD_TYPE, PKT_BAD_LENGTH, PKT_BAD_CRC };

int validate(const uint8_t *p, size_t n);
```

Check a packet of n bytes and return the **first** reason for rejection in this order: fewer than 5 bytes —
`TOO_SHORT`; a wrong sync byte — `BAD_SYNC`; a type outside 1…5 — `BAD_TYPE`; `n ≠ 5 + L` — `BAD_LENGTH`; a wrong sum —
`BAD_CRC`; otherwise `PKT_OK`. Read nothing beyond n bytes.

```
7
aa 02 00 02 10 20 98
```

Answer: `OK`.
