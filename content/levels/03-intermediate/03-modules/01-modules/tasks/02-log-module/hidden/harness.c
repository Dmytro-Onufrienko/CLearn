#include <stdio.h>
#include <clearn.h>

#include "log.h"

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        char op, msg[64];
        if (scanf(" %c", &op) != 1) return 1;
        if (op == 'A') {
            if (scanf("%63s", msg) != 1) return 1;
            log_add(msg);
        } else if (op == 'P') {
            log_print();
        } else if (op == 'N') {
            printf("%zu\n", log_count());
        } else {
            log_clear();
        }
    }
    clearn_measure_end();
    return 0;
}
