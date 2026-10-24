---
title: "The nearest targets"
---

A targeting system picks up to `k` nearest targets within range. Following `targets.hpp` (do not change it), write

```cpp
std::vector<int> nearest(const std::vector<Target> &targets, int x, int y, long long max_range, std::size_t k);
```

- a target is in range if its distance to the point `(x, y)` is **not greater** than `max_range`;
- the result is the `id`s of up to `k` targets, nearest first; at equal distances the smaller `id` first;
- coordinates are up to ±10⁶, so compare squared distances in `long long`, without roots.

The first input line is `n x y max_range k`, then `n` lines `id x y`. An empty result is `none`.

```
5 0 0 5 3
7 3 4
2 1 1
9 -6 0
4 -1 -1
5 0 5
```

Answer: `2 4 5`

The ideal complexity is O(n log n) in time and O(n) in memory.
