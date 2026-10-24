---
title: "Модуль журналу"
---

Заголовок `log.h` (його не змінюй):

```c
#define LOG_CAPACITY 3

void log_add(const char *msg);   /* up to 31 characters, longer ones are cut */
size_t log_count(void);          /* messages added since the start or the last clear */
void log_print(void);
void log_clear(void);
```

У `log.c` реалізуй журнал, що зберігає **останні** `LOG_CAPACITY` повідомлень. `log_print` друкує збережені від
найстарішого до найновішого як `#k повідомлення`, де k — порядковий номер повідомлення з 1. Порожній журнал нічого не
друкує.

Увесь стан модуля — `static`: у програмі є інші модулі зі своїми глобальними `count`, `head`, `entries`, `buffer`, і
імена не мають конфліктувати.

```
6
A boot
A gps-lock
A armed
A takeoff
P
N
```

Відповідь:

```
#2 gps-lock
#3 armed
#4 takeoff
4
```
