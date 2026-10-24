#include "bq.h"

void bq_init(BoundedQueue *q) {
    q->head = q->count = 0;
    pthread_mutex_init(&q->lock, NULL);
    pthread_cond_init(&q->not_empty, NULL);
    pthread_cond_init(&q->not_full, NULL);
}

void bq_put(BoundedQueue *q, int value) {
    pthread_mutex_lock(&q->lock);
    while (q->count == BQ_CAPACITY) pthread_cond_wait(&q->not_full, &q->lock);
    q->items[(q->head + q->count) % BQ_CAPACITY] = value;
    q->count++;
    pthread_cond_signal(&q->not_empty);
    pthread_mutex_unlock(&q->lock);
}

int bq_get(BoundedQueue *q) {
    pthread_mutex_lock(&q->lock);
    while (q->count == 0) pthread_cond_wait(&q->not_empty, &q->lock);
    int value = q->items[q->head];
    q->head = (q->head + 1) % BQ_CAPACITY;
    q->count--;
    pthread_cond_signal(&q->not_full);
    pthread_mutex_unlock(&q->lock);
    return value;
}
