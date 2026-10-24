---
title: "Recursion into a loop"
---

The header `walk.h` (do not change it):

```c
#define WALK_MAX_HEIGHT 64

typedef struct TreeNode {
    int key;
    struct TreeNode *left, *right;
} TreeNode;

long long tree_sum(const TreeNode *root);
```

Sum the keys of a tree (up to 10⁶ nodes, height at most `WALK_MAX_HEIGHT`) **without recursion and without `malloc`**:
a walk with an explicit stack — a local array of fixed size. Memory must be O(1): the stack depth is set by a
constant, not by the data.

A hidden program builds the tree from lines `key left right` (−1 for none; the root is node 0) and prints the sum.

```
3
1 1 2
2 -1 -1
3 -1 -1
```

Answer: `6`.
