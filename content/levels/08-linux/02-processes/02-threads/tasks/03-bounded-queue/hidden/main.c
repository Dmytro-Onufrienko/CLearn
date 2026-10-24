#include <pthread.h>
#include <stdio.h>

#include "bq.h"

static BoundedQueue q;
static int values[256], count;

static void *producer(void *arg) {
    (void)arg;
    for (int i = 0; i < count; i++) bq_put(&q, values[i]);
    bq_put(&q, -1);
    return NULL;
}

int main(void) {
    while (count < 256 && scanf("%d", &values[count]) == 1) count++;
    bq_init(&q);
    pthread_t t;
    pthread_create(&t, NULL, producer, NULL);
    long sum = 0;
    int received = 0, in_order = 1, v;
    while ((v = bq_get(&q)) != -1) {
        if (v != values[received]) in_order = 0;
        received++;
        sum += v;
    }
    pthread_join(t, NULL);
    printf("received %d, sum %ld, %s\n", received, sum, in_order ? "in order" : "out of order");
    return 0;
}
