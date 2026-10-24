#include "sched.h"

static struct {
    TaskFn fn;
    uint32_t period, left;
    volatile bool due;
} tasks[SCHED_MAX_TASKS];
static unsigned count;

bool sched_add(TaskFn fn, uint32_t period_ms) {
    if (count == SCHED_MAX_TASKS) return false;
    tasks[count].fn = fn;
    tasks[count].period = tasks[count].left = period_ms;
    tasks[count].due = false;
    count++;
    return true;
}

void sched_tick(void) {
    for (unsigned i = 0; i < count; i++)
        if (--tasks[i].left == 0) {
            tasks[i].left = tasks[i].period;
            tasks[i].due = true;
        }
}

void sched_run_pending(void) {
    for (unsigned i = 0; i < count; i++)
        if (tasks[i].due) {
            tasks[i].due = false;
            tasks[i].fn();
        }
}
