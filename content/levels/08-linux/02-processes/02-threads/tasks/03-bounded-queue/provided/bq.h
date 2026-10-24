#ifndef BQ_H
#define BQ_H

#include <pthread.h>

#define BQ_CAPACITY 4

typedef struct {
    int items[BQ_CAPACITY];
    unsigned head, count;
    pthread_mutex_t lock;
    pthread_cond_t not_empty, not_full;
} BoundedQueue;

void bq_init(BoundedQueue *q);
void bq_put(BoundedQueue *q, int value);   /* blocks while the queue is full */
int bq_get(BoundedQueue *q);               /* blocks while the queue is empty */

#endif
