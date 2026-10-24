#ifndef FRAME_H
#define FRAME_H

#include <stdint.h>

typedef struct {
    uint16_t id;
    uint16_t len;
    int16_t data[];
} Frame;

/* One block for the header and len values; the caller frees it with free(). NULL when out of memory. */
Frame *frame_new(uint16_t id, const int16_t *values, uint16_t len);

#endif
