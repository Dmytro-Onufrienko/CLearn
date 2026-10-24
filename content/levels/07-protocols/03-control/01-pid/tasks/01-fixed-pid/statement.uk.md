---
title: "ПІД на фіксованій комі"
---

Заголовок `pid.h` (його не змінюй) описує регулятор з коефіцієнтами в Q16.16. Реалізуй у `pid.c`:

```c
void pid_init(Pid *p, int32_t kp, int32_t ki, int32_t kd, int32_t out_min, int32_t out_max);
int32_t pid_step(Pid *p, int32_t setpoint, int32_t measured);
```

Крок рахуй **точно так** (добутки — у 64 бітах, зсув арифметичний):

1. `e = setpoint − measured`;
2. `d = −kd · (measured − prev_measured)`, на першому кроці `d = 0`; запам'ятати `measured`;
3. `integral += ki · e`;
4. `u = (kp · e + integral + d) >> 16`, обмежити `[out_min, out_max]` і повернути.

Прихована програма керує простим об'єктом (`y += (u − y) / 4`) і друкує `u y` на кожному кроці. Перший рядок вводу —
`kp ki kd out_min out_max кроки`, другий — уставки.

```
32768 6554 3277 -2000 2000 3
1000 1000 1000
```

Відповідь:

```
600 150
602 263
621 352
```
