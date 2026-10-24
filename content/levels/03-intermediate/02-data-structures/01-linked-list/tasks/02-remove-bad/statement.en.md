---
title: "Removing by condition"
---

In a list of readings (header `list.h`, do not change it) negative values are corrupted records. Write

```c
Node *remove_negative(Node *head);
```

that removes every node with a negative `value`, **frees** it with `free` and returns the new head. The order of the
rest is kept. Up to 10⁶ nodes; corrupted ones may come in a row and at the start.

A hidden program builds the list, calls the function and prints the result (or `empty`).

```
6
-1 -2 5 -3 -4 6
```

Answer: `5 6`.
