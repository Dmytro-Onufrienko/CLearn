#ifndef LAYOUT_H
#define LAYOUT_H

#include <stddef.h>

typedef struct {
    size_t size, align;   /* align is a power of two */
} Field;

/* Writes each field's offset as a C compiler would place it; returns the padded structure size. */
size_t layout(const Field *f, size_t n, size_t *offsets);

#endif
