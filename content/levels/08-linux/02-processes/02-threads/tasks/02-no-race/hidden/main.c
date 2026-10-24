#include <pthread.h>
#include <sched.h>
#include <stdio.h>

#include "race.h"

long counter;

void slow_increment(long *value) {
    long v = *value;
    sched_yield();
    *value = v + 1;
}

void *worker(void *arg);

int main(void) {
    int threads;
    if (scanf("%d", &threads) != 1 || threads < 1 || threads > 8) return 1;
    pthread_t t[8];
    for (int i = 0; i < threads; i++) pthread_create(&t[i], NULL, worker, NULL);
    for (int i = 0; i < threads; i++) pthread_join(t[i], NULL);
    printf("counter %ld\n", counter);
    return 0;
}
