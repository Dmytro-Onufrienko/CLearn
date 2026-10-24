#include <stdint.h>
#include <stdio.h>
#include "stm32f0xx.h"

#include "queue.h"

static volatile uint32_t ms;
static Queue q;
static unsigned long every, total;
static unsigned sent;

uint32_t millis(void) {
    return ms;
}

void SysTick_Handler(void) {
    ms++;
    if (sent < total && ms % every == 0) {
        Msg m = { (uint16_t)(sent % 3), (int16_t)(sent * 7 - 20) };
        if (queue_send_from_isr(&q, &m)) sent++;
    }
}

int main(void) {
    unsigned long timeout;
    if (scanf("%lu %lu %lu", &every, &total, &timeout) != 3) return 1;
    queue_init(&q);
    SysTick_Config(SystemCoreClock / 1000);
    Msg m;
    while (queue_receive(&q, &m, (uint32_t)timeout)) printf("sensor %u value %d at %lu\n", m.sensor, m.value, (unsigned long)ms);
    printf("timeout at %lu\n", (unsigned long)ms);
    return 0;
}
