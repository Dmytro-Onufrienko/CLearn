#include "node.h"

static bool check(const TreeNode *n, const TreeNode *lo, const TreeNode *hi) {
    if (!n) return true;
    if ((lo && n->key <= lo->key) || (hi && n->key >= hi->key)) return false;
    return check(n->left, lo, n) && check(n->right, n, hi);
}

bool is_bst(const TreeNode *root) {
    return check(root, NULL, NULL);
}
