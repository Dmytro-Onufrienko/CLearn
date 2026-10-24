---
title: "Бітовий набір"
---

Заголовок `bitset.h` (його не змінюй):

```c
typedef struct {
    uint32_t *words;
    size_t bits;
} Bitset;

bool bs_init(Bitset *b, size_t bits);   /* all clear; false when out of memory */
void bs_set(Bitset *b, size_t i);
bool bs_test(const Bitset *b, size_t i);
size_t bs_count(const Bitset *b);       /* the number of set bits */
void bs_free(Bitset *b);
```

Реалізуй набір з `bits` прапорців (до 10⁶) — **по одному біту** на прапорець у словах `uint32_t`: 10⁶ прапорців мають
займати близько 125 КБ.

Прихована програма встановлює біти зі списку, перевіряє інші й друкує кількість встановлених і перші 16 відповідей.

```
100
3 5 64 5
3 5 6 64
```

Відповідь:

```
count 2
101
```
