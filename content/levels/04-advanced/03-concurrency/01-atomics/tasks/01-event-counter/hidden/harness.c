#include <stdio.h>
#include <clearn.h>

#include "events.h"

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        char op;
        int k;
        if (scanf(" %c", &op) != 1) return 1;
        if (op == 'R') {
            if (scanf("%d", &k) != 1) return 1;
            for (int j = 0; j < k; j++) event_record();
        } else if (op == 'T') {
            printf("taken %u\n", event_take());
        } else {
            printf("total %u\n", event_total());
        }
    }
    clearn_measure_end();
    return 0;
}
