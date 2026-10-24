#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

#include "walk.h"

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    TreeNode *nodes = calloc(n > 0 ? n : 1, sizeof *nodes);
    if (!nodes) return 1;
    for (int i = 0; i < n; i++) {
        int l, r;
        if (scanf("%d %d %d", &nodes[i].key, &l, &r) != 3) return 1;
        nodes[i].left = l >= 0 ? &nodes[l] : NULL;
        nodes[i].right = r >= 0 ? &nodes[r] : NULL;
    }
    clearn_measure_begin();
    long long sum = tree_sum(n > 0 ? &nodes[0] : NULL);
    clearn_measure_end();
    printf("%lld\n", sum);
    free(nodes);
    return 0;
}
