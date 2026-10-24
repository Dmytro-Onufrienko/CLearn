---
title: "Packet size under control"
---

A telemetry packet is sent as 12 bytes with no gaps:

| Offset | Field | Type |
|---|---|---|
| 0 | `type` | `uint8_t` |
| 1 | `flags` | `uint8_t` |
| 2 | `seq` | `uint16_t` |
| 4 | `timestamp` | `uint32_t` |
| 8 | `value` | `int16_t` |
| 10 | `crc` | `uint16_t` |

In `packet.h` describe the structure `TelemetryPacket` with these fields and add `_Static_assert`s that check the size
of 12 and the field offsets (`offsetof` from `<stddef.h>`). The starter does not build: its size check fails.

A hidden program prints the size of the structure and the field offsets.
