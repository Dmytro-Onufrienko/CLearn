#include "stm32f0xx.h"

void set_af(GPIO_TypeDef *port, unsigned pin, unsigned af) {
    port->AFR[pin / 8] |= (af & 0xFu) << (4 * (pin % 8));
}

unsigned get_af(const GPIO_TypeDef *port, unsigned pin) {
    return (port->AFR[pin / 8] >> (4 * (pin % 8))) & 0xFu;
}
