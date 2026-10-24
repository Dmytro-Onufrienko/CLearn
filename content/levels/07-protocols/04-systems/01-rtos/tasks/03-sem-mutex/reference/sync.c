#include "stm32f0xx.h"

#include "sync.h"

void sem_init(Semaphore *s, uint32_t initial, uint32_t max) {
    s->count = initial;
    s->max = max;
}

bool sem_give_from_isr(Semaphore *s) {
    if (s->count == s->max) return false;
    s->count++;
    return true;
}

bool sem_try_take(Semaphore *s) {
    bool taken = false;
    __disable_irq();
    if (s->count > 0) {
        s->count--;
        taken = true;
    }
    __enable_irq();
    return taken;
}

void mutex_init(Mutex *m) {
    m->owner = -1;
    m->depth = 0;
}

bool mutex_lock(Mutex *m, int task) {
    if (m->owner == -1) {
        m->owner = task;
        m->depth = 1;
        return true;
    }
    if (m->owner != task) return false;
    m->depth++;
    return true;
}

bool mutex_unlock(Mutex *m, int task) {
    if (m->owner != task) return false;
    if (--m->depth == 0) m->owner = -1;
    return true;
}
