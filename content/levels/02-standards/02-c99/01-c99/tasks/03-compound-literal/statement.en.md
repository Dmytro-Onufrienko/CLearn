---
title: "A compound literal"
---

## What to do

Implement two packet-sending functions without any helper variable of type `Packet` — pass a compound literal to
`send`:

- `send_heartbeat` — a packet with `type = 1`, `len = 0`;
- `send_reading` — a packet with `type = 2`, `len = 1`, `data[0] = value`.

## What is given

The header `packet.h` (do not change it):

```c
typedef struct {
    uint8_t type, id, len;
    uint8_t data[8];
} Packet;

void send(const Packet *p);
void send_heartbeat(uint8_t id);
void send_reading(uint8_t id, uint8_t value);
```

The function `send` comes from a hidden program: it prints every packet sent. You do not need to read anything from
the keyboard.

## Input

The first line is the number of commands q (1 ≤ q ≤ 100). Then q lines: `H id` — send a heartbeat, `R id value` —
send a reading; `id` and `value` are from 0 to 255.

## Output

For each packet, a line `type=<type> id=<id> len=<len>` followed by `len` data bytes separated by spaces.

## Example explained

`H 7` is a heartbeat from device 7: type 1, no data. `R 7 42` is the reading 42: type 2, one data byte.

## Edge cases

The largest `id` and `value` (255), a reading first and a heartbeat after it.
