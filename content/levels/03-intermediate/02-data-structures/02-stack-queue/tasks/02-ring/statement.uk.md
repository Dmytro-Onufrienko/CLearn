---
title: "Кільцева черга"
---

Заголовок `ring.h` (його не змінюй):

```c
#define RING_CAPACITY 4

typedef struct {
    int data[RING_CAPACITY];
    unsigned head, tail, count;
} Ring;

void ring_init(Ring *r);
bool ring_push(Ring *r, int v);
bool ring_pop(Ring *r, int *out);
unsigned ring_size(const Ring *r);
```

У `ring.c` реалізуй кільцеву чергу на масиві `data`:

- `ring_push` — додає в кінець; якщо черга повна — нічого не змінює і повертає `false`;
- `ring_pop` — забирає найстаріший елемент у `*out`; якщо черга порожня — `false`;
- `ring_size` — кількість елементів.

Кожна операція — O(1), без `malloc`. Прихована програма виконує команди `P v`, `G`, `S` і друкує результати.

```
7
P 1
P 2
G
P 3
S
G
G
```

Відповідь:

```
ok
ok
1
ok
2
2
3
```
