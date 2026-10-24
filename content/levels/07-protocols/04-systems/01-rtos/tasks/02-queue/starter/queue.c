#include "stm32f0xx.h"

#include "queue.h"

void queue_init(Queue *q) {
    q->head = q->tail = 0;
}

bool queue_send_from_isr(Queue *q, const Msg *m) {
    return false;
}

bool queue_receive(Queue *q, Msg *m, uint32_t timeout_ms) {
    return false;
}
