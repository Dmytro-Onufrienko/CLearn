#ifndef TIMELOG_H
#define TIMELOG_H

#include <stddef.h>
#include <stdint.h>

/* The first timestamp, then the deltas, each as a little-endian-group varint (LEB128); returns the byte count. */
size_t encode_times(const uint32_t *t, size_t n, uint8_t *out);
/* Restores the timestamps; returns their count. */
size_t decode_times(const uint8_t *in, size_t len, uint32_t *t);

#endif
