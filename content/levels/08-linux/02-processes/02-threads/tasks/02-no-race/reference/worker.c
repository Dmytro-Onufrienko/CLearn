#include <pthread.h>
#include <stddef.h>

#include "race.h"

static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;

void *worker(void *arg) {
    (void)arg;
    for (int i = 0; i < 1000; i++) {
        pthread_mutex_lock(&lock);
        slow_increment(&counter);
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}
