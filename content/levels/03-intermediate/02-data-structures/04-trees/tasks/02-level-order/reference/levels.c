#include <stdlib.h>

#include "node.h"

size_t level_order(const TreeNode *root, int *out) {
    if (!root) return 0;
    size_t cap = 16, head = 0, tail = 0, count = 0;
    const TreeNode **queue = malloc(cap * sizeof *queue);
    if (!queue) return 0;
    queue[tail++] = root;
    while (head < tail) {
        const TreeNode *n = queue[head++];
        out[count++] = n->key;
        if (tail + 2 > cap) {
            cap *= 2;
            const TreeNode **bigger = realloc(queue, cap * sizeof *queue);
            if (!bigger) break;
            queue = bigger;
        }
        if (n->left) queue[tail++] = n->left;
        if (n->right) queue[tail++] = n->right;
    }
    free(queue);
    return count;
}
