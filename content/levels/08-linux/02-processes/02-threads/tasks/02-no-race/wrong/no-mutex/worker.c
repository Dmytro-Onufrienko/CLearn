#include <pthread.h>
#include <stddef.h>

#include "race.h"

void *worker(void *arg) {
    (void)arg;
    for (int i = 0; i < 1000; i++) slow_increment(&counter);
    return NULL;
}
