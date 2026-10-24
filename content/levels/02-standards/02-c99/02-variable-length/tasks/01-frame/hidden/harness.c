#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

#include "frame.h"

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
    clearn_measure_begin();
    Frame *f = frame_new(7, v, (uint16_t)n);
    clearn_measure_end();
    if (!f) {
        puts("NULL");
        return 0;
    }
    long sum = 0;
    for (unsigned i = 0; i < f->len; i++) sum += f->data[i];
    printf("%u %u %ld\n", f->id, f->len, sum);
    free(f);
    free(v);
    return 0;
}
