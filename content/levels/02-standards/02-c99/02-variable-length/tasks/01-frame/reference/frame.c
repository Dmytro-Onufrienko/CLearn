#include <stdlib.h>
#include <string.h>

#include "frame.h"

Frame *frame_new(uint16_t id, const int16_t *values, uint16_t len) {
    Frame *f = malloc(sizeof *f + len * sizeof f->data[0]);
    if (!f) return NULL;
    f->id = id;
    f->len = len;
    memcpy(f->data, values, len * sizeof f->data[0]);
    return f;
}
