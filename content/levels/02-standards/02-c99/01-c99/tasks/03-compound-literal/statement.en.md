---
title: "A compound literal"
---

The header `packet.h` (do not change it) describes a packet and the send function:

```c
typedef struct {
    uint8_t type, id, len;
    uint8_t data[8];
} Packet;

void send(const Packet *p);
void send_heartbeat(uint8_t id);
void send_reading(uint8_t id, uint8_t value);
```

Implement the two functions without any helper variable of type `Packet` — pass a compound literal to `send`:

- `send_heartbeat` — a packet with `type = 1`, `len = 0`;
- `send_reading` — a packet with `type = 2`, `len = 1`, `data[0] = value`.

A hidden program prints every packet sent.

```
2
H 7
R 7 42
```

Answer:

```
type=1 id=7 len=0
type=2 id=7 len=1 42
```
