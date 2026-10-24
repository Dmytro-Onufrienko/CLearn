#ifndef READINGS_H
#define READINGS_H

#include <stddef.h>
#include <stdint.h>

typedef struct {
    uint16_t *id;
    int32_t *value;
    uint32_t *time;
    size_t n;
} Readings;

/* Writes the ids of readings with |value| > limit into out, in order; returns their number. */
size_t select_alerts(const Readings *r, int32_t limit, uint16_t *out);

#endif
