---
title: "An opaque sensor type"
---

The header `sensor.h` (do not change it) declares an opaque type:

```c
typedef struct Sensor Sensor;

Sensor *sensor_create(const char *name, int min, int max);
void sensor_destroy(Sensor *s);                 /* NULL is allowed */
bool sensor_update(Sensor *s, int value);
int sensor_last(const Sensor *s);
unsigned sensor_rejected(const Sensor *s);
const char *sensor_name(const Sensor *s);
```

In `sensor.c` define `struct Sensor` and implement the functions:

- `sensor_create` — `NULL` if `min > max` or there is no memory. The name is **copied** (up to 15 characters, longer
  ones are cut): the caller's buffer is overwritten later;
- `sensor_update` — a value within `[min, max]` is stored as the last one and returns `true`; otherwise it is counted
  as rejected and returns `false`;
- `sensor_last` — the last accepted value (0 if none yet), `sensor_rejected` — the number of rejected values.

A hidden program runs the commands `C name min max`, `U value`, `S`, `D`.

```
4
C Baro 900 1100
U 1013
U 1200
S
```

Answer:

```
created
ok
rejected
Baro 1013 1
```
