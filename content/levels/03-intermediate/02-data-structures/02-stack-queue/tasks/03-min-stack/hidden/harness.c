#include <stdio.h>
#include <clearn.h>

#include "minstack.h"

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    MinStack *s = ms_create();
    if (!s) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        char op;
        int v;
        if (scanf(" %c", &op) != 1) return 1;
        if (op == 'P') {
            if (scanf("%d", &v) != 1 || !ms_push(s, v)) return 1;
        } else if (op == 'O') {
            printf("%d\n", ms_pop(s));
        } else {
            printf("%d\n", ms_min(s));
        }
    }
    clearn_measure_end();
    ms_destroy(s);
    return 0;
}
