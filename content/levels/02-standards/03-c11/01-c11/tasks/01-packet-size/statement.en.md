---
title: "Packet size under control"
---

## What to do

A telemetry packet goes over the wire as 12 bytes without gaps:

| Offset | Field | Type |
|---|---|---|
| 0 | `type` | `uint8_t` |
| 1 | `flags` | `uint8_t` |
| 2 | `seq` | `uint16_t` |
| 4 | `timestamp` | `uint32_t` |
| 8 | `value` | `int16_t` |
| 10 | `crc` | `uint16_t` |

In `packet.h` describe the struct `TelemetryPacket` with these fields and add `_Static_assert`s that check the size 12
and the field offsets (`offsetof` from `<stddef.h>`). The starter does not build: its size check fails.

## What is given

A hidden program includes `packet.h` and prints the struct size and the field offsets. You do not need to read
anything from the keyboard.

## Input

There is no input: the hidden program reads nothing.

## Output

Two lines: `size <size>` and `type <offset> flags <offset> seq <offset> timestamp <offset> value <offset> crc <offset>`.

## Example explained

With the fields in the order of the table, each is already aligned: `seq` (2 bytes) is at offset 2, `timestamp`
(4 bytes) at 4. There are no padding bytes, 12 in total.

## Edge cases

Fields in another order get padding bytes between them: the size and offsets change, and the output shows it.
`_Static_assert` catches such a mistake already at build time.
