---
title: "Is it a search tree?"
---

The header `node.h` (do not change it) describes the node `TreeNode { int key; TreeNode *left, *right; }` and the
function

```c
bool is_bst(const TreeNode *root);
```

Return `true` if the tree is a **strict** search tree: for every node all keys of the left subtree are smaller and of
the right subtree larger than its key. Keys are any `int`. An empty tree is a search tree. Up to 10⁶ nodes, height
O(log n).

A hidden program builds the tree from lines `key left right` (node numbers, −1 for none; the root is node 0) and prints
`yes` or `no`.

```
4
10 1 2
5 -1 3
15 -1 -1
12 -1 -1
```

Answer: `no` — 12 is in the left subtree of root 10.
