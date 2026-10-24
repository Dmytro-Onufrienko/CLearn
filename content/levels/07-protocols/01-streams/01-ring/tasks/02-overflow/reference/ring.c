#include "ring.h"

static volatile uint8_t buf[RING_SIZE];
static volatile uint32_t head, tail, dropped;

bool ring_put(uint8_t b) {
    if (head - tail == RING_SIZE) {
        dropped++;
        return false;
    }
    buf[head % RING_SIZE] = b;
    head++;
    return true;
}

bool ring_get(uint8_t *b) {
    if (tail == head) return false;
    *b = buf[tail % RING_SIZE];
    tail++;
    return true;
}

uint32_t ring_dropped(void) {
    return dropped;
}
