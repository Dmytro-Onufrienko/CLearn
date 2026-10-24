#include <stdio.h>
#include <clearn.h>

#include "tree.h"

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    Tree *t = tree_new();
    if (!t) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        char op;
        int k;
        if (scanf(" %c", &op) != 1) return 1;
        if (op == 'H') {
            printf("%zu\n", tree_height(t));
            continue;
        }
        if (scanf("%d", &k) != 1) return 1;
        if (op == 'I') puts(tree_insert(t, k) ? "added" : "exists");
        else puts(tree_contains(t, k) ? "yes" : "no");
    }
    clearn_measure_end();
    tree_free(t);
    return 0;
}
