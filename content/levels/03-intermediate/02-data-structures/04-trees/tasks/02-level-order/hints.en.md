## Direction

Recursion goes deep, but you need to go wide. A level-order walk is a queue.

## Key idea

Put the root into the queue; while it is not empty, take a node, write its key, enqueue its left and right children.

## Near solution

The queue is a `const TreeNode **` array from `malloc` that grows by doubling with `realloc`; indices `head` and `tail`. Do not forget `free`.
