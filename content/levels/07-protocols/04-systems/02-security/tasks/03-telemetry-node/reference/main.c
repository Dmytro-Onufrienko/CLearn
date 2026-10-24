#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "stm32f0xx.h"

#define RX_SIZE 128
static volatile uint8_t rx[RX_SIZE];
static volatile uint32_t rx_head, rx_tail;
static uint32_t ok, bad, replay, last_seq;
static int have_seq;

void USART2_IRQHandler(void) {
    if (USART2->ISR & USART_ISR_RXNE) {
        uint8_t b = (uint8_t)USART2->RDR;
        if (rx_head - rx_tail < RX_SIZE) rx[rx_head++ % RX_SIZE] = b;
    }
}

static void i2c_start(uint8_t addr, int read, int n) {
    I2C1->CR2 = ((uint32_t)addr << 1) | (read ? I2C_CR2_RD_WRN : 0) | ((uint32_t)n << I2C_CR2_NBYTES_Pos) | I2C_CR2_AUTOEND | I2C_CR2_START;
}

static void i2c_wait_stop(void) {
    while (!(I2C1->ISR & I2C_ISR_STOPF)) {}
    I2C1->ICR = I2C_ICR_STOPCF;
}

static int temperature_centi(void) {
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
    return (int)((int32_t)(int16_t)((msb << 8) | lsb) * 100 / 256);
}

static void reply(const char *body) {
    uint8_t cs = 0;
    for (const char *p = body; *p; p++) cs ^= (uint8_t)*p;
    printf("$%s*%02X\n", body, cs);
}

static int hex_digit(char c) {
    if (c >= '0' && c <= '9') return c - '0';
    if (c >= 'A' && c <= 'F') return c - 'A' + 10;
    if (c >= 'a' && c <= 'f') return c - 'a' + 10;
    return -1;
}

static void handle(char *line) {
    if (line[0] != '$') return;
    char *star = strchr(line, '*');
    if (!star || strlen(star) != 3 || hex_digit(star[1]) < 0 || hex_digit(star[2]) < 0) {
        bad++;
        return;
    }
    uint8_t cs = 0;
    for (char *p = line + 1; p < star; p++) cs ^= (uint8_t)*p;
    if (cs != hex_digit(star[1]) * 16 + hex_digit(star[2])) {
        bad++;
        return;
    }
    *star = '\0';
    char *fields[4];
    int n = 0;
    for (char *f = strtok(line + 1, ","); f && n < 4; f = strtok(NULL, ",")) fields[n++] = f;
    if (n != 3 || strcmp(fields[0], "CMD") != 0 || !*fields[1] || strspn(fields[1], "0123456789") != strlen(fields[1])) {
        bad++;
        return;
    }
    uint32_t seq = (uint32_t)strtoul(fields[1], NULL, 10);
    char body[48];
    if (have_seq && seq <= last_seq) {
        replay++;
        snprintf(body, sizeof body, "NAK,%lu,REPLAY", (unsigned long)seq);
        reply(body);
        return;
    }
    have_seq = 1;
    last_seq = seq;
    if (strcmp(fields[2], "PING") == 0) {
        ok++;
        snprintf(body, sizeof body, "ACK,%lu,PONG", (unsigned long)seq);
    } else if (strcmp(fields[2], "TEMP") == 0) {
        ok++;
        int c = temperature_centi();
        snprintf(body, sizeof body, "TEMP,%lu,%s%d.%02d", (unsigned long)seq, c < 0 ? "-" : "", abs(c) / 100, abs(c) % 100);
    } else if (strcmp(fields[2], "STAT") == 0) {
        ok++;
        snprintf(body, sizeof body, "STAT,%lu,ok=%lu,bad=%lu,replay=%lu", (unsigned long)seq, (unsigned long)ok, (unsigned long)bad, (unsigned long)replay);
    } else {
        snprintf(body, sizeof body, "NAK,%lu,UNKNOWN", (unsigned long)seq);
    }
    reply(body);
}

int main(void) {
    RCC->APB1ENR |= RCC_APB1ENR_I2C1EN;
    I2C1->CR1 = I2C_CR1_PE;
    USART2->CR1 |= USART_CR1_RXNEIE;
    NVIC_EnableIRQ(USART2_IRQn);
    char line[72];
    unsigned n = 0;
    for (;;) {
        while (rx_tail != rx_head) {
            char c = (char)rx[rx_tail++ % RX_SIZE];
            if (c == '\n') {
                line[n] = '\0';
                handle(line);
                n = 0;
            } else if (n < sizeof line - 1) {
                line[n++] = c;
            }
        }
        __WFI();
    }
}
