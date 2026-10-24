---
title: "A stack with a minimum"
---

The header `minstack.h` (do not change it) declares an opaque type:

```c
typedef struct MinStack MinStack;

MinStack *ms_create(void);
void ms_destroy(MinStack *s);
bool ms_push(MinStack *s, int v);   /* false when out of memory */
int ms_pop(MinStack *s);            /* never called on an empty stack */
int ms_min(const MinStack *s);      /* never called on an empty stack */
```

In `minstack.c` define `struct MinStack` and implement the functions so that **each** works in O(1) (`ms_push` on
average, with memory growth). The number of elements is not known in advance, up to 10⁶.

A hidden program runs the commands `P v`, `O` (pop and print), `M` (print the minimum).

```
5
P 3
P 1
M
O
M
```

Answer:

```
1
1
3
```
