#ifndef WALK_H
#define WALK_H

#define WALK_MAX_HEIGHT 64

typedef struct TreeNode {
    int key;
    struct TreeNode *left, *right;
} TreeNode;

/* The sum of all keys, without recursion or malloc. */
long long tree_sum(const TreeNode *root);

#endif
