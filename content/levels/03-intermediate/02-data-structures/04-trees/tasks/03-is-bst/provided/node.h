#ifndef NODE_H
#define NODE_H

#include <stdbool.h>
#include <stddef.h>

typedef struct TreeNode {
    int key;
    struct TreeNode *left, *right;
} TreeNode;

/* True if every left subtree key is smaller and every right subtree key larger than its node. */
bool is_bst(const TreeNode *root);

#endif
