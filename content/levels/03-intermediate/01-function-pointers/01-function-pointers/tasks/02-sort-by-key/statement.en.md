---
title: "Sorting by key"
---

The header `record.h` (do not change it):

```c
typedef struct {
    int id, time, value;
} Record;

void sort_records(Record *r, size_t n, int key);
```

Implement `sort_records` with `qsort` and different comparison functions:

- `key = 0` — by `id`, ascending;
- `key = 1` — by `time`, ascending; equal times by `id`;
- `key = 2` — by `value`, **descending**; equal values by `id`.

Values can be any `int`, including ±2·10⁹. IDs are unique. Complexity: O(n log n).

```
3 2
1 50 7
2 10 -3
3 40 7
```

Answer:

```
1 50 7
3 40 7
2 10 -3
```
