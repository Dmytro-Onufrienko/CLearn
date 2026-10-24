#include "node.h"

static void walk(const TreeNode *n, int *out, size_t *count) {
    if (!n) return;
    out[(*count)++] = n->key;
    walk(n->left, out, count);
    walk(n->right, out, count);
}

size_t level_order(const TreeNode *root, int *out) {
    size_t count = 0;
    walk(root, out, &count);
    return count;
}
