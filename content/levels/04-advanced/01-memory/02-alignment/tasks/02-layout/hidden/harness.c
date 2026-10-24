#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

#include "layout.h"

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    Field *f = malloc((n > 0 ? n : 1) * sizeof *f);
    size_t *offsets = malloc((n > 0 ? n : 1) * sizeof *offsets);
    if (!f || !offsets) return 1;
    for (int i = 0; i < n; i++)
        if (scanf("%zu %zu", &f[i].size, &f[i].align) != 2) return 1;
    clearn_measure_begin();
    size_t size = layout(f, (size_t)n, offsets);
    clearn_measure_end();
    for (int i = 0; i < n && i < 16; i++) printf(i + 1 < n && i + 1 < 16 ? "%zu " : "%zu\n", offsets[i]);
    printf("size %zu\n", size);
    free(f);
    free(offsets);
    return 0;
}
