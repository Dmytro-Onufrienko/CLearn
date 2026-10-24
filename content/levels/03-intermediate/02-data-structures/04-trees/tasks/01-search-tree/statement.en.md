---
title: "A search tree"
---

The header `tree.h` (do not change it) declares an opaque tree of sensor IDs:

```c
typedef struct Tree Tree;

Tree *tree_new(void);
bool tree_insert(Tree *t, int key);          /* false if the key is already there or out of memory */
bool tree_contains(const Tree *t, int key);
size_t tree_height(const Tree *t);           /* in nodes: empty 0, one node 1 */
void tree_free(Tree *t);
```

In `tree.c` implement a binary search tree. Keys arrive in random order (up to 10⁶ operations), so the height is
O(log n), and each operation is O(log n) on average.

A hidden program runs `I k`, `F k`, `H` and prints the results.

```
6
I 5
I 3
I 8
I 3
F 8
H
```

Answer:

```
added
added
added
exists
yes
2
```
