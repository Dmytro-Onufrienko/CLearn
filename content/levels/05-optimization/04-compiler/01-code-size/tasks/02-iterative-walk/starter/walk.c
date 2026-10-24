#include "walk.h"

long long tree_sum(const TreeNode *root) {
    if (!root) return 0;
    return root->key + tree_sum(root->left) + tree_sum(root->right);
}
