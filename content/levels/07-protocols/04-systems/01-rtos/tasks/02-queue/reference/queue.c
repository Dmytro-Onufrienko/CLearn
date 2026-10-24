#include "stm32f0xx.h"

#include "queue.h"

void queue_init(Queue *q) {
    q->head = q->tail = 0;
}

bool queue_send_from_isr(Queue *q, const Msg *m) {
    if (q->head - q->tail == QUEUE_LEN) return false;
    q->items[q->head % QUEUE_LEN] = *m;
    q->head++;
    return true;
}

bool queue_receive(Queue *q, Msg *m, uint32_t timeout_ms) {
    uint32_t start = millis();
    while (q->tail == q->head) {
        if (millis() - start >= timeout_ms) return false;
        __WFI();
    }
    *m = q->items[q->tail % QUEUE_LEN];
    q->tail++;
    return true;
}
