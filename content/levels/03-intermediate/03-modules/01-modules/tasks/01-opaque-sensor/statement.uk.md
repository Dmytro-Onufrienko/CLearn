---
title: "Непрозорий тип датчика"
---

Заголовок `sensor.h` (його не змінюй) оголошує непрозорий тип:

```c
typedef struct Sensor Sensor;

Sensor *sensor_create(const char *name, int min, int max);
void sensor_destroy(Sensor *s);                 /* NULL is allowed */
bool sensor_update(Sensor *s, int value);
int sensor_last(const Sensor *s);
unsigned sensor_rejected(const Sensor *s);
const char *sensor_name(const Sensor *s);
```

У `sensor.c` опиши `struct Sensor` і реалізуй функції:

- `sensor_create` — `NULL`, якщо `min > max` або немає пам'яті. Ім'я **копіюється** (до 15 символів, довше —
  обрізається): буфер того, хто викликав, потім буде перезаписано;
- `sensor_update` — значення в межах `[min, max]` запам'ятовує як останнє і повертає `true`; інакше рахує як
  відкинуте і повертає `false`;
- `sensor_last` — останнє прийняте значення (0, якщо ще не було), `sensor_rejected` — кількість відкинутих.

Прихована програма виконує команди `C ім'я min max`, `U значення`, `S`, `D`.

```
4
C Baro 900 1100
U 1013
U 1200
S
```

Відповідь:

```
created
ok
rejected
Baro 1013 1
```
