#ifndef NODE_H
#define NODE_H

#include <stdbool.h>
#include <stddef.h>

typedef struct TreeNode {
    int key;
    struct TreeNode *left, *right;
} TreeNode;

/* Writes the keys level by level into out (room for every node); returns their number. */
size_t level_order(const TreeNode *root, int *out);

#endif
