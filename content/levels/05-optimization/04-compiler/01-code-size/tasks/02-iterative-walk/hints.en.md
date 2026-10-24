## Direction

The stack is an array `const TreeNode *stack[...]` and a top index. Push the root; while the stack is not empty, pop a node, add its key, push its children.

## Key idea

If you push the **right child, then the left** and process the left first, the stack holds at most one postponed node per level — at most `height + 1`.

## Near solution

`const TreeNode *stack[WALK_MAX_HEIGHT + 1]; size_t top = 0; if (root) stack[top++] = root; while (top) { const TreeNode *n = stack[--top]; sum += n->key; if (n->right) stack[top++] = n->right; if (n->left) stack[top++] = n->left; }`
