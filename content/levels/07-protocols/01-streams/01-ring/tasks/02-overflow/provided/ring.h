#ifndef RING_H
#define RING_H

#include <stdbool.h>
#include <stdint.h>

#define RING_SIZE 16   /* a power of two */

bool ring_put(uint8_t b);      /* from the interrupt: false (and one more dropped byte) when full */
bool ring_get(uint8_t *b);     /* from the main loop: false when empty */
uint32_t ring_dropped(void);

#endif
