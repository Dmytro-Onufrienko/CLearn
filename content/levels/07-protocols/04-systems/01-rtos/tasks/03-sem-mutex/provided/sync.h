#ifndef SYNC_H
#define SYNC_H

#include <stdbool.h>
#include <stdint.h>

typedef struct {
    volatile uint32_t count;
    uint32_t max;
} Semaphore;

void sem_init(Semaphore *s, uint32_t initial, uint32_t max);
bool sem_give_from_isr(Semaphore *s);   /* false when count == max */
bool sem_try_take(Semaphore *s);        /* false when count == 0; safe against the interrupt */

typedef struct {
    int owner;        /* -1 when free */
    uint32_t depth;   /* recursive locks by the owner */
} Mutex;

void mutex_init(Mutex *m);
bool mutex_lock(Mutex *m, int task);     /* true if free or already ours (depth + 1) */
bool mutex_unlock(Mutex *m, int task);   /* false if task is not the owner */

#endif
