---
title: "A parallel sum"
---

Write

```c
long long parallel_sum(const int32_t *a, size_t n, int threads);
```

that splits the array into `threads` parts (1…16), sums each in its own thread (`pthread_create`) and returns the
total after `pthread_join` of every thread. Each thread writes its result into its own structure — there are no shared
variables that change. n does not have to divide by `threads`.

```
5 2
1 2 3 4 5
```

Answer: `15 matches`
