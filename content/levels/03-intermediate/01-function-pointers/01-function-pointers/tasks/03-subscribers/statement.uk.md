---
title: "Підписка на події"
---

Заголовок `events.h` (його не змінюй):

```c
#define MAX_SUBSCRIBERS 4

typedef void (*Handler)(int event);

int subscribe(Handler h);
int unsubscribe(Handler h);
void publish(int event);
```

У `events.c` реалізуй список підписників (без `malloc`, на статичному масиві):

- `subscribe` — додає обробник у кінець і повертає 0; якщо він уже є або місць немає — −1;
- `unsubscribe` — прибирає обробник і повертає 0, **зберігаючи порядок** решти; якщо його немає — −1;
- `publish` — викликає всіх підписників у порядку підписки.

Прихована програма виконує команди `S ім'я`, `U ім'я`, `P подія` і друкує результати.

```
4
S log
S led
P 5
U log
```

Відповідь:

```
S log 0
S led 0
log 5
led 5
U log 0
```
