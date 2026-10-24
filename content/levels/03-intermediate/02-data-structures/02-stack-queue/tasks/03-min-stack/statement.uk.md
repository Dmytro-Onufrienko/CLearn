---
title: "Стек з мінімумом"
---

Заголовок `minstack.h` (його не змінюй) оголошує непрозорий тип:

```c
typedef struct MinStack MinStack;

MinStack *ms_create(void);
void ms_destroy(MinStack *s);
bool ms_push(MinStack *s, int v);   /* false when out of memory */
int ms_pop(MinStack *s);            /* never called on an empty stack */
int ms_min(const MinStack *s);      /* never called on an empty stack */
```

У `minstack.c` опиши `struct MinStack` і реалізуй функції так, щоб **кожна** працювала за O(1) (`ms_push` — у
середньому, з ростом пам'яті). Кількість елементів невідома наперед, до 10⁶.

Прихована програма виконує команди `P v`, `O` (зняти й надрукувати), `M` (надрукувати мінімум).

```
5
P 3
P 1
M
O
M
```

Відповідь:

```
1
1
3
```
