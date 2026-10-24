#ifndef SLIP_H
#define SLIP_H

#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>

#define SLIP_END 0xC0
#define SLIP_ESC 0xDB
#define SLIP_ESC_END 0xDC
#define SLIP_ESC_ESC 0xDD
#define SLIP_MAX 32

typedef struct {
    uint8_t buf[SLIP_MAX];
    size_t len;
    bool escaped;   /* the previous byte was ESC */
    bool broken;    /* this frame is damaged: drop it at the next END */
} SlipDecoder;

void slip_init(SlipDecoder *d);
/* > 0: a frame of that length is in buf; 0: nothing yet (or an empty frame); -1: a damaged frame was dropped. */
int slip_feed(SlipDecoder *d, uint8_t byte);

#endif
