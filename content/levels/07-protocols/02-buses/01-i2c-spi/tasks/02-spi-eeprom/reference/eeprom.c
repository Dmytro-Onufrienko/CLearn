#include <stddef.h>
#include <stdint.h>
#include "stm32f0xx.h"

static uint8_t xfer(uint8_t b) {
    *(volatile uint8_t *)&SPI1->DR = b;
    while (!(SPI1->SR & SPI_SR_RXNE)) {}
    return *(volatile uint8_t *)&SPI1->DR;
}

static void select(int on) {
    GPIOA->BSRR = on ? GPIO_BSRR_BR_4 : GPIO_BSRR_BS_4;   /* CS is active low */
}

static void spi_init(void) {
    static int ready;
    if (ready) return;
    ready = 1;
    RCC->AHBENR |= RCC_AHBENR_GPIOAEN;
    RCC->APB2ENR |= RCC_APB2ENR_SPI1EN;
    MODIFY_REG(GPIOA->MODER, GPIO_MODER_MODER4, GPIO_MODER_MODER4_0);
    select(0);
    SPI1->CR1 = SPI_CR1_MSTR | SPI_CR1_SSM | SPI_CR1_SSI | SPI_CR1_SPE;
    SPI1->CR2 = SPI_CR2_FRXTH | (7u << SPI_CR2_DS_Pos);
}

static void wait_ready(void) {
    for (;;) {
        select(1);
        xfer(0x05);
        uint8_t status = xfer(0);
        select(0);
        if (!(status & 1)) return;
    }
}

void eeprom_read(uint8_t addr, uint8_t *data, size_t n) {
    spi_init();
    select(1);
    xfer(0x03);
    xfer(addr);
    for (size_t i = 0; i < n; i++) data[i] = xfer(0);
    select(0);
}

void eeprom_write(uint8_t addr, const uint8_t *data, size_t n) {
    spi_init();
    while (n > 0) {
        size_t room = 16 - (addr % 16);
        size_t chunk = n < room ? n : room;
        select(1);
        xfer(0x06);
        select(0);
        select(1);
        xfer(0x02);
        xfer(addr);
        for (size_t i = 0; i < chunk; i++) xfer(data[i]);
        select(0);
        wait_ready();
        addr = (uint8_t)(addr + chunk);
        data += chunk;
        n -= chunk;
    }
}
