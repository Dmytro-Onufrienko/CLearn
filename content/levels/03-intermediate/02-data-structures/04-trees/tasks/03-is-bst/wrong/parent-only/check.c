#include "node.h"

bool is_bst(const TreeNode *root) {
    if (!root) return true;
    if (root->left && root->left->key >= root->key) return false;
    if (root->right && root->right->key <= root->key) return false;
    return is_bst(root->left) && is_bst(root->right);
}
