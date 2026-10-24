---
title: "Packing a message"
---

The header `mav.h` (do not change it) describes the `Heartbeat` structure and the function

```c
size_t pack_heartbeat(uint8_t out[17], const Heartbeat *hb, uint8_t seq, uint8_t sysid, uint8_t compid);
```

Write the complete MAVLink v1 frame of a HEARTBEAT message (`MSGID` 0, `LEN` 9, `CRC_EXTRA` 50) and return its length:

- the header: `0xFE`, `LEN`, `SEQ`, `SYSID`, `COMPID`, `MSGID`;
- the payload: `custom_mode` (4 bytes, little-endian), `type`, `autopilot`, `base_mode`, `system_status`,
  `mavlink_version` = 3;
- CRC-16/X.25 (as in the lesson's example, starting at 0xFFFF) over the bytes from `LEN` to the end of the payload,
  then `CRC_EXTRA`; written low byte first.

A hidden program prints the frame. An input line is `seq sysid compid custom_mode type autopilot base_mode status`.

```
1
0 1 1 0 2 3 81 4
```

Answer: `fe 09 00 01 01 00 00 00 00 00 02 03 51 04 03 7d dd`
