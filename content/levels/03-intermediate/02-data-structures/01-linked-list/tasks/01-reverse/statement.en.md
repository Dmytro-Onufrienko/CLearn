---
title: "Reversing a list"
---

The header `list.h` (do not change it) describes the node `Node { int value; Node *next; }` and the function

```c
Node *reverse(Node *head);
```

Reverse the list in place — only by rearranging the `next` pointers, without new nodes or arrays — and return the new
head. The list may be empty and may have up to 10⁶ nodes.

A hidden program builds the list, calls the function and prints the result (or `empty`).

```
4
1 2 3 4
```

Answer: `4 3 2 1`.
