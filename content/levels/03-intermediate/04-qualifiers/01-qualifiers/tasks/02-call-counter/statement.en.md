---
title: "A call counter"
---

Write `uint16_t next_seq(void)` that returns a packet sequence number: 1, 2, 3, … 65535, then 1 again (the value 0 is
reserved and never returned).

Keep the state in a **local** `static` variable inside the function — the program has other modules with globals
`seq`, `counter`, `count`, and there must be no clash with them.

A hidden program calls the function q times and prints the last k numbers.

```
3 3
```

Answer: `1 2 3`.
