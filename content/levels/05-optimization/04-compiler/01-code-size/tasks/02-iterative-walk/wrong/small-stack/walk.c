#include <stddef.h>

#include "walk.h"

long long tree_sum(const TreeNode *root) {
    const TreeNode *stack[16];
    size_t top = 0;
    long long sum = 0;
    if (root) stack[top++] = root;
    while (top > 0) {
        const TreeNode *n = stack[--top];
        sum += n->key;
        if (n->left && top < 16) stack[top++] = n->left;
        if (n->right && top < 16) stack[top++] = n->right;
    }
    return sum;
}
