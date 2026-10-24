#include <limits.h>
#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

#include "ring.h"

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    char *op = malloc(q > 0 ? q : 1);
    int *val = malloc((q > 0 ? q : 1) * sizeof *val);
    int *res = malloc((q > 0 ? q : 1) * sizeof *res);   /* push: 1/0; pop: value, or INT_MIN when empty; size */
    if (!op || !val || !res) return 1;
    for (int i = 0; i < q; i++) {
        if (scanf(" %c", &op[i]) != 1) return 1;
        if (op[i] == 'P' && scanf("%d", &val[i]) != 1) return 1;
    }
    Ring r;
    ring_init(&r);
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        if (op[i] == 'P') res[i] = ring_push(&r, val[i]);
        else if (op[i] == 'G') res[i] = ring_pop(&r, &val[i]) ? val[i] : INT_MIN;
        else res[i] = (int)ring_size(&r);
    }
    clearn_measure_end();
    for (int i = 0; i < q; i++) {
        if (op[i] == 'P') puts(res[i] ? "ok" : "full");
        else if (op[i] == 'G' && res[i] == INT_MIN) puts("empty");
        else printf("%d\n", res[i]);
    }
    free(op);
    free(val);
    free(res);
    return 0;
}
