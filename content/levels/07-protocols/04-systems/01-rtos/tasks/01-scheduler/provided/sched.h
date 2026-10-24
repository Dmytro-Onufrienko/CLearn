#ifndef SCHED_H
#define SCHED_H

#include <stdbool.h>
#include <stdint.h>

#define SCHED_MAX_TASKS 4

typedef void (*TaskFn)(void);

bool sched_add(TaskFn fn, uint32_t period_ms);   /* false when the table is full */
void sched_tick(void);                            /* from SysTick, every millisecond */
void sched_run_pending(void);                     /* from the main loop: every task that became due, in the order added */

#endif
