---
title: "Telemetry dispatcher"
---

The level's capstone task. The header `telemetry.h` (do not change it) describes a module that handles a stream of
packets:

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

Packet types:

| `type` | Action |
|---|---|
| 0 — registration | sensor `id` with limit `value` (> 0, otherwise `OUT_OF_RANGE`); a repeat is `DUPLICATE` |
| 1 — reading | if `|value| ≤ limit`, count it in the sensor's statistics; otherwise `OUT_OF_RANGE` and an alert `{id, value}` |
| 2 — reset | clear the sensor's statistics |
| other | `BAD_TYPE` |

A reading or reset of an unregistered sensor is `UNKNOWN_SENSOR`. Running out of memory is `NO_MEMORY`.

In `dispatcher.c` implement the module:

- handlers for the types are a **table of function pointers**, no `switch`;
- finding a sensor by `id` is a **hash table** (up to 2.5·10⁵ sensors, up to 10⁶ packets; a linear search is O(n²));
- alerts are a **ring buffer** of the last `TD_ALERT_CAPACITY`: a new alert in a full buffer pushes out the oldest;
- `td_report` calls `row` for each sensor in registration order and returns their number;
- `td_alerts` copies the alerts from the oldest and returns their number;
- `td_error_text` is the description from `TD_ERRORS` (`unknown error` for an unknown code).

A hidden program handles the packets and prints the count of each error, a report per sensor (`id count min max` or
`id 0 - -`) and the alerts.

```
6
0 7 100
1 7 20
1 7 -40
1 3 5
1 7 150
9 7 0
```

Answer:

```
ok: 3
unknown packet type: 1
sensor not registered: 1
value out of range: 1
7 2 -40 20
alert 7 150
```
