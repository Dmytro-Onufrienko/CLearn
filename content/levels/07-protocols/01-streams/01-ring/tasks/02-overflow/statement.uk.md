---
title: "Буфер без втрат"
---

Заголовок `ring.h` (його не змінюй):

```c
#define RING_SIZE 16   /* a power of two */

bool ring_put(uint8_t b);      /* from the interrupt: false (and one more dropped byte) when full */
bool ring_get(uint8_t *b);     /* from the main loop: false when empty */
uint32_t ring_dropped(void);
```

У `ring.c` реалізуй кільцевий буфер на `RING_SIZE` байтів для одного записувача (переривання) і одного читача
(головний цикл). Коли буфер повний, `ring_put` **відкидає новий** байт, повертає `false` і рахує втрату: початок
повідомлення цінніший за кінець.

Прихована програма приймає рядок у перериванні, поки головний цикл зайнятий, потім вичитує буфер (перевід рядка
друкується як `/`) і друкує кількість втрачених байтів.

```
telemetry frame number 42 ok
```

Відповідь: `got "telemetry frame " dropped 13`
