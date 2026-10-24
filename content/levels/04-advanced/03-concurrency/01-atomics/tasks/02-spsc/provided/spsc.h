#ifndef SPSC_H
#define SPSC_H

#include <stdatomic.h>
#include <stdbool.h>

#define SPSC_CAPACITY 8   /* a power of two */

typedef struct {
    int data[SPSC_CAPACITY];
    atomic_uint head;   /* advanced only by the consumer */
    atomic_uint tail;   /* advanced only by the producer */
} Spsc;

void spsc_init(Spsc *q);
bool spsc_push(Spsc *q, int v);   /* producer: false when full */
bool spsc_pop(Spsc *q, int *out); /* consumer: false when empty */

#endif
