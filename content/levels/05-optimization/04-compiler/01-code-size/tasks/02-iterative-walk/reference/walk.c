#include <stddef.h>

#include "walk.h"

long long tree_sum(const TreeNode *root) {
    const TreeNode *stack[WALK_MAX_HEIGHT + 1];
    size_t top = 0;
    long long sum = 0;
    if (root) stack[top++] = root;
    while (top > 0) {
        const TreeNode *n = stack[--top];
        sum += n->key;
        if (n->right) stack[top++] = n->right;
        if (n->left) stack[top++] = n->left;
    }
    return sum;
}
