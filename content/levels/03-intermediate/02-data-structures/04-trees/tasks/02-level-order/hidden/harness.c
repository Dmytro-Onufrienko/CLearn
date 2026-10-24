#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

#include "node.h"

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    TreeNode *nodes = calloc(n > 0 ? n : 1, sizeof *nodes), *root = NULL;
    int *out = malloc((n > 0 ? n : 1) * sizeof *out);
    if (!nodes || !out) return 1;
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &nodes[i].key) != 1) return 1;
        TreeNode **link = &root;
        while (*link) link = nodes[i].key < (*link)->key ? &(*link)->left : &(*link)->right;
        *link = &nodes[i];
    }
    clearn_measure_begin();
    size_t count = level_order(root, out);
    clearn_measure_end();
    if (count == 0) puts("empty");
    for (size_t i = 0; i < count; i++) printf(i + 1 < count ? "%d " : "%d\n", out[i]);
    free(nodes);
    free(out);
    return 0;
}
