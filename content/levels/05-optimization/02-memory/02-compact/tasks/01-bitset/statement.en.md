---
title: "A bit set"
---

The header `bitset.h` (do not change it):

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

Implement a set of `bits` flags (up to 10⁶) — **one bit** per flag in `uint32_t` words: 10⁶ flags should take about
125 KB.

A hidden program sets the bits from one list, tests others and prints the number of set bits and the first 16 answers.

```
100
3 5 64 5
3 5 6 64
```

Answer:

```
count 2
101
```
