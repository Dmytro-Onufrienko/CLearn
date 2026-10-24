#ifndef RECORD_H
#define RECORD_H

#include <stddef.h>

typedef struct {
    int id, time, value;
} Record;

/* key 0: id ascending; 1: time ascending, then id; 2: value descending, then id. */
void sort_records(Record *r, size_t n, int key);

#endif
