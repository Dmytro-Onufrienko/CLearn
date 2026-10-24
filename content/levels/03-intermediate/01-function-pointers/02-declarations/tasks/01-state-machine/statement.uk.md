---
title: "Автомат станів на функціях"
---

Заголовок `fsm.h` (його не змінюй):

```c
typedef struct State State;
struct State {
    State (*on_event)(char event);   /* returns the next state */
    const char *name;
};

State start(void);
```

Кожен стан — функція, що отримує подію і повертає наступний стан. У `fsm.c` реалізуй автомат дрона:

| Стан | Подія → новий стан |
|---|---|
| `IDLE` (початковий) | `A` → `ARMED` |
| `ARMED` | `T` → `FLYING`, `D` → `IDLE` |
| `FLYING` | `L` → `LANDING` |
| `LANDING` | `G` → `IDLE` |
| `FAILSAFE` | — (лишається назавжди) |

Подія `E` з будь-якого стану, крім `FAILSAFE`, — перехід у `FAILSAFE`. Будь-яка інша подія лишає стан без змін.
`start()` повертає `IDLE`.

Прихована програма подає рядок подій (до 10⁶) і друкує кінцевий стан і кількість змін стану.

```
4
AXTE
```

Відповідь: `FAILSAFE 3`.
