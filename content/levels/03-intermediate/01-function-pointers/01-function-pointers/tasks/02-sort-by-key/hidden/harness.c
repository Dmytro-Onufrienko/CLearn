#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

#include "record.h"

int main(void) {
    int n, key;
    if (scanf("%d %d", &n, &key) != 2) return 1;
    Record *r = malloc((n > 0 ? n : 1) * sizeof *r);
    if (!r) return 1;
    for (int i = 0; i < n; i++)
        if (scanf("%d %d %d", &r[i].id, &r[i].time, &r[i].value) != 3) return 1;
    clearn_measure_begin();
    sort_records(r, (size_t)n, key);
    clearn_measure_end();
    for (int i = 0; i < n; i++) printf("%d %d %d\n", r[i].id, r[i].time, r[i].value);
    free(r);
    return 0;
}
