#include <stdio.h>
#include <clearn.h>

#include "pool.h"

static Pool pool;

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    pool_init(&pool);
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        char op;
        int k;
        if (scanf(" %c", &op) != 1) return 1;
        if (op == 'A') {
            Block *b = pool_alloc(&pool);
            if (b) printf("%ld\n", (long)(b - pool.blocks));
            else puts("null");
        } else if (op == 'F') {
            if (scanf("%d", &k) != 1) return 1;
            pool_free(&pool, &pool.blocks[k]);
            printf("freed %d\n", k);
        } else {
            printf("available %zu\n", pool_available(&pool));
        }
    }
    clearn_measure_end();
    return 0;
}
