#ifndef FRAME_H
#define FRAME_H

#include <stddef.h>
#include <stdint.h>

/* "CL", N (big-endian u16), N records of id (big-endian u16) and value (little-endian i32).
   Calls record for each one and returns N; -1 for a bad signature, -2 for a size mismatch. */
int parse_frame(const uint8_t *buf, size_t n, void (*record)(uint16_t id, int32_t value));

#endif
