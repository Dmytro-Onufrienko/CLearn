---
title: "Кооперативний планувальник"
---

Заголовок `sched.h` (його не змінюй):

```c
#define SCHED_MAX_TASKS 4
typedef void (*TaskFn)(void);

bool sched_add(TaskFn fn, uint32_t period_ms);   /* false when the table is full */
void sched_tick(void);                            /* from SysTick, every millisecond */
void sched_run_pending(void);                     /* from the main loop */
```

Реалізуй кооперативний планувальник:

- задача з періодом P стає готовою на мілісекундах P, 2P, 3P, …;
- `sched_tick` лише **позначає** готові задачі — жодна задача не виконується в перериванні;
- `sched_run_pending` виконує всі позначені задачі в порядку додавання і знімає позначки;
- таблиця — на `SCHED_MAX_TASKS` задач, п'ята не додається.

Прихована програма додає задачі з періодами з вводу (і дві з періодом 50 мс) й друкує ім'я і час кожного запуску.

```
5 12 26
```

Відповідь:

```
fast 5
fast 10
slow 12
fast 15
fast 20
slow 24
fast 25
```
