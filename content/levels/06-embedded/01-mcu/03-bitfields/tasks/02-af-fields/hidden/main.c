#include <stdio.h>
#include "stm32f0xx.h"

void set_af(GPIO_TypeDef *port, unsigned pin, unsigned af);
unsigned get_af(const GPIO_TypeDef *port, unsigned pin);

int main(void) {
    int q;
    unsigned pins[16];
    if (scanf("%d", &q) != 1 || q > 16) return 1;
    RCC->AHBENR |= RCC_AHBENR_GPIOBEN;
    GPIOB->AFR[0] = 0x11111111u;   /* an earlier configuration */
    for (int i = 0; i < q; i++) {
        unsigned af;
        if (scanf("%u %u", &pins[i], &af) != 2) return 1;
        set_af(GPIOB, pins[i], af);
    }
    printf("AFR %08lx %08lx\nget", (unsigned long)GPIOB->AFR[0], (unsigned long)GPIOB->AFR[1]);
    for (int i = 0; i < q; i++) printf(" %u", get_af(GPIOB, pins[i]));
    printf("\n");
    return 0;
}
