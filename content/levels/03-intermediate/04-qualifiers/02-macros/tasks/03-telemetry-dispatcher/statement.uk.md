---
title: "Диспетчер телеметрії"
---

Підсумкова задача рівня. Заголовок `telemetry.h` (його не змінюй) описує модуль, що обробляє потік пакетів:

```c
#define TD_ERRORS(X)                            \
    X(OK, "ok")                                 \
    X(BAD_TYPE, "unknown packet type")          \
    X(UNKNOWN_SENSOR, "sensor not registered")  \
    X(DUPLICATE, "sensor already registered")   \
    X(OUT_OF_RANGE, "value out of range")       \
    X(NO_MEMORY, "out of memory")

enum td_error { TD_OK, TD_BAD_TYPE, …, TD_ERROR_COUNT };   /* generated from TD_ERRORS */

typedef struct { uint8_t type; uint32_t id; int32_t value; } Packet;
typedef struct { uint32_t id; int32_t value; } Alert;
#define TD_ALERT_CAPACITY 4

typedef struct Dispatcher Dispatcher;
Dispatcher *td_create(void);
void td_destroy(Dispatcher *d);
enum td_error td_handle(Dispatcher *d, const Packet *p);
size_t td_report(const Dispatcher *d, void (*row)(uint32_t id, unsigned count, int32_t min, int32_t max));
size_t td_alerts(const Dispatcher *d, Alert *out);
const char *td_error_text(enum td_error e);
```

Типи пакетів:

| `type` | Дія |
|---|---|
| 0 — реєстрація | датчик `id` з межею `value` (> 0, інакше `OUT_OF_RANGE`); повторна — `DUPLICATE` |
| 1 — показник | якщо `|value| ≤ межа` — врахувати в статистиці датчика; інакше `OUT_OF_RANGE` і тривога `{id, value}` |
| 2 — скидання | обнулити статистику датчика |
| інший | `BAD_TYPE` |

Показник чи скидання незареєстрованого датчика — `UNKNOWN_SENSOR`. Не вистачило пам'яті — `NO_MEMORY`.

У `dispatcher.c` реалізуй модуль:

- обробники типів — **таблиця вказівників на функції**, без `switch`;
- пошук датчика за `id` — **хеш-таблиця** (до 2,5·10⁵ датчиків, до 10⁶ пакетів; лінійний пошук — O(n²));
- тривоги — **кільцевий буфер** на `TD_ALERT_CAPACITY` останніх: нова тривога в повному буфері витісняє найстарішу;
- `td_report` викликає `row` для кожного датчика в порядку реєстрації і повертає їхню кількість;
- `td_alerts` копіює тривоги від найстарішої і повертає кількість;
- `td_error_text` — опис з `TD_ERRORS` (для невідомого коду — `unknown error`).

Прихована програма обробляє пакети й друкує кількість кожної помилки, звіт по датчиках (`id кількість мін макс` або
`id 0 - -`) і тривоги.

```
6
0 7 100
1 7 20
1 7 -40
1 3 5
1 7 150
9 7 0
```

Відповідь:

```
ok: 3
unknown packet type: 1
sensor not registered: 1
value out of range: 1
7 2 -40 20
alert 7 150
```
