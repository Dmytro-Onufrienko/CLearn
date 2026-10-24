---
title: "Атомарний лічильник подій"
---

Заголовок `events.h` (його не змінюй):

```c
void event_record(void);     /* called from an interrupt */
unsigned event_take(void);   /* called from the main loop */
unsigned event_total(void);
```

У `events.c` реалізуй лічильник на `<stdatomic.h>`:

- `event_record` — зареєструвати подію;
- `event_take` — повернути кількість подій з минулого `event_take` і обнулити її **однією** атомарною операцією, щоб
  подія, що прийде посередині, не загубилася;
- `event_total` — скільки подій зареєстровано за весь час.

Прихована програма виконує `R k` (k подій), `T`, `S`.

```
5
R 3
T
R 2
T
S
```

Відповідь:

```
taken 3
taken 2
total 5
```
