#include <stdlib.h>

#include "record.h"

static int by_id(const void *pa, const void *pb) {
    const Record *a = pa, *b = pb;
    return a->id - b->id;
}

static int by_time(const void *pa, const void *pb) {
    const Record *a = pa, *b = pb;
    return a->time != b->time ? a->time - b->time : a->id - b->id;
}

static int by_value_desc(const void *pa, const void *pb) {
    const Record *a = pa, *b = pb;
    return a->value != b->value ? b->value - a->value : a->id - b->id;
}

static int (*const CMP[])(const void *, const void *) = { by_id, by_time, by_value_desc };

void sort_records(Record *r, size_t n, int key) {
    qsort(r, n, sizeof *r, CMP[key]);
}
