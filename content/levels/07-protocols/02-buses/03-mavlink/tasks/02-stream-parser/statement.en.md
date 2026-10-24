---
title: "A message stream parser"
---

The header `mavparse.h` (do not change it) describes the parser structure and the function

```c
bool mav_feed(MavParser *p, uint8_t b);
```

that parses a stream of MAVLink v1 frames byte by byte and returns `true` when a valid message is ready in `p->msg`.
The known types:

| `MSGID` | Message | `LEN` | `CRC_EXTRA` |
|---|---|---|---|
| 0 | HEARTBEAT | 9 | 50 |
| 1 | SYS_STATUS | 31 | 124 |

The rules:

- bytes before `0xFE` are skipped; after `0xFE` the whole frame is read (`LEN` payload bytes + 2 CRC bytes);
- an unknown `MSGID` — `unknown++`; a wrong length for a known type or a wrong CRC (with `CRC_EXTRA`) —
  `crc_errors++`;
- for each accepted one: `received++`, and if there was a previous one, `lost += (seq − last_seq − 1) mod 256`;
  `last_seq = seq`.

A hidden program prints each accepted message and a summary.
