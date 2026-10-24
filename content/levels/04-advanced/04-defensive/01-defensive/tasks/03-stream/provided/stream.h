#ifndef STREAM_H
#define STREAM_H

#include <stddef.h>
#include <stdint.h>

typedef struct {
    size_t frames, bad, readings;
    double sum;    /* of all readings in good frames */
    float max;     /* the largest reading; meaningful when readings > 0 */
} StreamStats;

/* Frames: 55 AA, count (1..16), count x (id BE u16, value BE float), checksum LE u16 (sum of the frame's bytes).
   A bad frame counts in bad and the scan moves on by one byte. */
void scan_stream(const uint8_t *s, size_t n, StreamStats *st);

#endif
