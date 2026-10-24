---
title: "Таблиця налаштувань"
---

Заголовок `modes.h` (його не змінюй) оголошує режими польоту і таблицю обмежень:

```c
enum mode { MODE_RETURN, MODE_SPORT, MODE_HOVER, MODE_CRUISE, MODE_LANDING, MODE_COUNT };

typedef struct {
    int max_speed;      /* m/s */
    int max_altitude;   /* m */
} ModeLimits;

extern const ModeLimits LIMITS[MODE_COUNT];
```

У `limits.c` визнач `LIMITS` з такими значеннями:

| Режим | Швидкість | Висота |
|---|---|---|
| `MODE_SPORT` | 25 | 120 |
| `MODE_CRUISE` | 15 | 300 |
| `MODE_HOVER` | 0 | 50 |
| `MODE_RETURN` | 12 | 100 |

`MODE_LANDING` ще не налаштовано — нулі. Порядок у `enum` може змінитися в наступній версії прошивки, тож таблиця
не має залежати від нього.

Прихована програма друкує обмеження режимів за їхніми номерами.
