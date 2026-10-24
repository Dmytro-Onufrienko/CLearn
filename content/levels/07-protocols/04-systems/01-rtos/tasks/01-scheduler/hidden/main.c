#include <stdint.h>
#include <stdio.h>
#include "stm32f0xx.h"

#include "sched.h"

static volatile uint32_t ms;

void SysTick_Handler(void) {
    ms++;
    sched_tick();
}

static void report(const char *name) {
    printf("%s %lu%s\n", name, (unsigned long)ms, __get_IPSR() ? " (inside an interrupt!)" : "");
}

static void fast(void) { report("fast"); }
static void slow(void) { report("slow"); }
static void beat(void) { report("beat"); }

int main(void) {
    unsigned long fast_ms, slow_ms, until;
    if (scanf("%lu %lu %lu", &fast_ms, &slow_ms, &until) != 3) return 1;
    sched_add(fast, fast_ms);
    sched_add(slow, slow_ms);
    if (!sched_add(beat, 50) || !sched_add(beat, 50) || sched_add(beat, 50)) puts("task table limit is wrong");
    SysTick_Config(SystemCoreClock / 1000);
    while (ms < until) {
        sched_run_pending();
        __WFI();
    }
    return 0;
}
