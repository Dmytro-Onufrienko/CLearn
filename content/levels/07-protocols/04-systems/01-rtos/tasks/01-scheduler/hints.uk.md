## Напрям

Таблиця записів `{ fn, period, left, due }` і лічильник задач — усе `static` у `sched.c`.

## Ключова ідея

`sched_tick` зменшує `left` кожної задачі; на нулі — `left = period` і `due = true`. Сама функція задачі тут не викликається.

## Майже рішення

`sched_run_pending`: `for (i) if (tasks[i].due) { tasks[i].due = false; tasks[i].fn(); }` — позначку знімай **до** виклику, щоб не втратити новий тик під час виконання.
