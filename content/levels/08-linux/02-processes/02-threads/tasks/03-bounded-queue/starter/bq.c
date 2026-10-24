#include "bq.h"

void bq_init(BoundedQueue *q) {
    q->head = q->count = 0;
    pthread_mutex_init(&q->lock, NULL);
    pthread_cond_init(&q->not_empty, NULL);
    pthread_cond_init(&q->not_full, NULL);
}

void bq_put(BoundedQueue *q, int value) {
}

int bq_get(BoundedQueue *q) {
    return -1;
}
