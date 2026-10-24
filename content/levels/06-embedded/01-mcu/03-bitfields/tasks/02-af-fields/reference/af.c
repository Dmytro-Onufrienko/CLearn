#include "stm32f0xx.h"

void set_af(GPIO_TypeDef *port, unsigned pin, unsigned af) {
    unsigned shift = 4 * (pin % 8);
    port->AFR[pin / 8] = (port->AFR[pin / 8] & ~(0xFu << shift)) | ((af & 0xFu) << shift);
}

unsigned get_af(const GPIO_TypeDef *port, unsigned pin) {
    return (port->AFR[pin / 8] >> (4 * (pin % 8))) & 0xFu;
}
