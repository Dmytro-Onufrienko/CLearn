#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

#include "log.h"

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int16_t *v = malloc((n > 0 ? n : 1) * sizeof *v);
    if (!v) return 1;
    for (int i = 0; i < n; i++) {
        int x;
        if (scanf("%d", &x) != 1) return 1;
        v[i] = (int16_t)x;
    }
    Log *log = NULL;
    clearn_measure_begin();
    for (int i = 0; i < n; i++) {
        Log *next = log_push(log, v[i]);
        if (!next) {
            puts("out of memory");
            return 0;
        }
        log = next;
    }
    clearn_measure_end();
    if (!log) {
        puts("empty");
    } else {
        long sum = 0;
        for (size_t i = 0; i < log->len; i++) sum += log->items[i];
        printf("len %zu sum %ld last %d\n", log->len, sum, log->len ? log->items[log->len - 1] : 0);
        puts(log->cap >= log->len && log->cap <= 2 * log->len + 8 ? "cap ok" : "cap bad");
    }
    free(log);
    free(v);
    return 0;
}
