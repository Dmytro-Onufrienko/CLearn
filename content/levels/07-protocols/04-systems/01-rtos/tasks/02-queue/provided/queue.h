#ifndef QUEUE_H
#define QUEUE_H

#include <stdbool.h>
#include <stdint.h>

#define QUEUE_LEN 8

typedef struct {
    uint16_t sensor;
    int16_t value;
} Msg;

typedef struct {
    Msg items[QUEUE_LEN];
    volatile uint32_t head, tail;   /* free-running: head by the sender, tail by the receiver */
} Queue;

uint32_t millis(void);   /* provided by the program */

void queue_init(Queue *q);
bool queue_send_from_isr(Queue *q, const Msg *m);            /* false when full */
bool queue_receive(Queue *q, Msg *m, uint32_t timeout_ms);   /* false after timeout_ms without a message */

#endif
