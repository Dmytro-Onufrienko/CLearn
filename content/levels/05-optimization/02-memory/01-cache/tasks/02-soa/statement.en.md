---
title: "A structure of arrays"
---

Readings are stored as a **structure of arrays** — a separate array for each field. The header `readings.h` (do not
change it):

```c
typedef struct {
    uint16_t *id;
    int32_t *value;
    uint32_t *time;
    size_t n;
} Readings;

size_t select_alerts(const Readings *r, int32_t limit, uint16_t *out);
```

Write into `out`, in order, the `id`s of the readings with `|value| > limit`, and return their number (limit ≥ 0, n up
to 10⁶). Pass over only the arrays you need.

A hidden program prints the count and the first 10 identifiers.

```
4 10
1 5 0
2 -12 1
3 10 2
4 11 3
```

(lines: `id value time`)

Answer:

```
2
2 4
```
