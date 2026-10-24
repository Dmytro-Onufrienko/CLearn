---
title: "Черга між задачами"
---

Заголовок `queue.h` (його не змінюй) описує чергу повідомлень `Msg` на `QUEUE_LEN` елементів і функції:

```c
void queue_init(Queue *q);
bool queue_send_from_isr(Queue *q, const Msg *m);            /* false when full */
bool queue_receive(Queue *q, Msg *m, uint32_t timeout_ms);   /* false after timeout_ms without a message */
```

`queue_send_from_isr` викликають з переривання, `queue_receive` — з головного циклу. Отримання **чекає**
повідомлення, сплячи в `__WFI()`, але не довше `timeout_ms`: якщо `millis() − start ≥ timeout_ms`, а черга досі
порожня, — повертає `false`. Функцію `millis()` дає програма.

Прихована програма в перериванні SysTick надсилає повідомлення кожні N мс, а головний цикл друкує отримані й момент
тайм-ауту. Ввід — `період кількість тайм-аут`.

```
3 2 10
```

Відповідь:

```
sensor 0 value -20 at 3
sensor 1 value -13 at 6
timeout at 16
```
