---
title: "Level-order traversal"
---

The header `node.h` (do not change it) describes the node `TreeNode { int key; TreeNode *left, *right; }` and the
function

```c
size_t level_order(const TreeNode *root, int *out);
```

Write the tree's keys into `out` **level by level**: first the root, then all nodes of depth 1 from left to right,
then depth 2 and so on. Return the number of nodes. The `out` array already has enough room. Up to 10⁶ nodes; the
tree may be empty.

A hidden program builds a search tree by inserting keys one by one, calls the function and prints the result.

```
5
5 3 8 1 4
```

Answer: `5 3 8 1 4`.
