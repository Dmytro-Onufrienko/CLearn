---
title: "Складений літерал"
---

Заголовок `packet.h` (його не змінюй) описує пакет і функцію відправлення:

```c
typedef struct {
    uint8_t type, id, len;
    uint8_t data[8];
} Packet;

void send(const Packet *p);
void send_heartbeat(uint8_t id);
void send_reading(uint8_t id, uint8_t value);
```

Реалізуй дві функції без жодної допоміжної змінної типу `Packet` — передай у `send` складений літерал:

- `send_heartbeat` — пакет `type = 1`, `len = 0`;
- `send_reading` — пакет `type = 2`, `len = 1`, `data[0] = value`.

Прихована програма друкує кожен відправлений пакет.

```
2
H 7
R 7 42
```

Відповідь:

```
type=1 id=7 len=0
type=2 id=7 len=1 42
```
