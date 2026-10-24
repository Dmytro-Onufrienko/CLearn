#include <stdint.h>
#include "stm32f0xx.h"

int lm75_read_centi(void) {
    /* I2C1 on, write pointer 0 to 0x48, read 2 bytes, convert */
    return 0;
}
