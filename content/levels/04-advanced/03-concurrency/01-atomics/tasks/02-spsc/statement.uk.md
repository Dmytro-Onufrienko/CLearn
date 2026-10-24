---
title: "Черга для двох потоків"
---

Заголовок `spsc.h` (його не змінюй):

```c
#define SPSC_CAPACITY 8   /* a power of two */

typedef struct {
    int data[SPSC_CAPACITY];
    atomic_uint head;   /* advanced only by the consumer */
    atomic_uint tail;   /* advanced only by the producer */
} Spsc;

void spsc_init(Spsc *q);
bool spsc_push(Spsc *q, int v);   /* producer: false when full */
bool spsc_pop(Spsc *q, int *out); /* consumer: false when empty */
```

Реалізуй кільцеву чергу «один пише — один читає» без блокувань:

- `head` і `tail` — **вільні лічильники** (ростуть необмежено, переповнюються як `unsigned`), комірка —
  `лічильник % SPSC_CAPACITY`; кількість елементів — `tail - head`, тож вміщається рівно `SPSC_CAPACITY` елементів;
- виробник пише дані, а потім публікує `tail` з `memory_order_release`; споживач читає `tail` з `memory_order_acquire`
  (і навпаки для `head`).

Прихована програма виконує `P v` і `G` і друкує `ok`/`full`, значення або `empty`.

```
4
P 1
P 2
G
G
```

Відповідь:

```
ok
ok
1
2
```
