---
title: "Merging two sorted lists"
---

Two lists (header `list.h`, do not change it) are sorted ascending. Write

```c
Node *merge(Node *a, Node *b);
```

that merges them into one sorted list made of **the same nodes** — no new nodes or arrays — and returns the head.
Equal values: the node from `a` first. Each list has up to 5·10⁵ nodes, and either may be empty.

A hidden program builds both lists, calls the function and prints the result (or `empty`).

```
3
1 4 9
2
2 4
```

Answer: `1 2 4 4 9`.
