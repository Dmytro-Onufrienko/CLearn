#include <stdint.h>
#include "stm32f0xx.h"

static void i2c_start(uint8_t addr, int read, int n) {
    I2C1->CR2 = ((uint32_t)addr << 1) | (read ? I2C_CR2_RD_WRN : 0) | ((uint32_t)n << I2C_CR2_NBYTES_Pos) | I2C_CR2_AUTOEND | I2C_CR2_START;
}

static void i2c_wait_stop(void) {
    while (!(I2C1->ISR & I2C_ISR_STOPF)) {}
    I2C1->ICR = I2C_ICR_STOPCF;
}

int lm75_read_centi(void) {
    RCC->APB1ENR |= RCC_APB1ENR_I2C1EN;
    I2C1->CR1 = I2C_CR1_PE;
    i2c_start(0x48, 0, 1);
    while (!(I2C1->ISR & I2C_ISR_TXIS)) {}
    I2C1->TXDR = 0;
    i2c_wait_stop();
    i2c_start(0x48, 1, 2);
    while (!(I2C1->ISR & I2C_ISR_RXNE)) {}
    uint8_t msb = (uint8_t)I2C1->RXDR;
    while (!(I2C1->ISR & I2C_ISR_RXNE)) {}
    uint8_t lsb = (uint8_t)I2C1->RXDR;
    i2c_wait_stop();
    (void)lsb;
    int32_t raw = (int16_t)(msb << 8);
    return (int)(raw * 100 / 256);
}
