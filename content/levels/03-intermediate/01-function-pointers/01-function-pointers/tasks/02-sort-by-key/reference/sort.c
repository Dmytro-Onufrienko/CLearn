#include <stdlib.h>

#include "record.h"

static int cmp_int(int a, int b) {
    return (a > b) - (a < b);
}

static int by_id(const void *pa, const void *pb) {
    const Record *a = pa, *b = pb;
    return cmp_int(a->id, b->id);
}

static int by_time(const void *pa, const void *pb) {
    const Record *a = pa, *b = pb;
    int c = cmp_int(a->time, b->time);
    return c ? c : cmp_int(a->id, b->id);
}

static int by_value_desc(const void *pa, const void *pb) {
    const Record *a = pa, *b = pb;
    int c = cmp_int(b->value, a->value);
    return c ? c : cmp_int(a->id, b->id);
}

static int (*const CMP[])(const void *, const void *) = { by_id, by_time, by_value_desc };

void sort_records(Record *r, size_t n, int key) {
    qsort(r, n, sizeof *r, CMP[key]);
}
