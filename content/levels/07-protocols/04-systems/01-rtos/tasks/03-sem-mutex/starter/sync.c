#include "stm32f0xx.h"

#include "sync.h"

void sem_init(Semaphore *s, uint32_t initial, uint32_t max) {
    s->count = initial;
    s->max = max;
}

bool sem_give_from_isr(Semaphore *s) {
    return false;
}

bool sem_try_take(Semaphore *s) {
    return false;
}

void mutex_init(Mutex *m) {
    m->owner = -1;
    m->depth = 0;
}

bool mutex_lock(Mutex *m, int task) {
    return false;
}

bool mutex_unlock(Mutex *m, int task) {
    return false;
}
