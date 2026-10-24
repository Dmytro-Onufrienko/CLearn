#include <stdbool.h>
#include <stdint.h>
#include <stdio.h>
#include "stm32f0xx.h"

#include "mac.h"

bool frame_verify(const uint8_t *frame, size_t n, const uint8_t key[16]);

/* Cycles of four checks of the same frame, counted by TIM2 at the core clock. */
static uint32_t cycles_of(const uint8_t *frame, size_t n, const uint8_t key[16]) {
    RCC->APB1ENR |= RCC_APB1ENR_TIM2EN;
    TIM2->PSC = 0;
    TIM2->ARR = 0xFFFFFFFFu;
    TIM2->EGR = TIM_EGR_UG;
    TIM2->CR1 = TIM_CR1_CEN;
    uint32_t t0 = TIM2->CNT;
    for (int k = 0; k < 4; k++) {
        volatile bool r = frame_verify(frame, n, key);
        (void)r;
    }
    uint32_t t1 = TIM2->CNT;
    TIM2->CR1 = 0;
    return t1 - t0;
}

static int read_bytes(uint8_t *out, int max) {
    int n;
    if (scanf("%d", &n) != 1 || n > max) return -1;
    for (int i = 0; i < n; i++) {
        unsigned v;
        if (scanf("%x", &v) != 1) return -1;
        out[i] = (uint8_t)v;
    }
    return n;
}

int main(void) {
    uint8_t key[16], frame[64];
    if (read_bytes(key, 16) != 16) return 1;
    int q;
    if (scanf("%d", &q) != 1) return 1;
    for (int i = 0; i < q; i++) {
        int n = read_bytes(frame, sizeof frame);
        if (n < 0) return 1;
        puts(frame_verify(frame, (size_t)n, key) ? "authentic" : "forged");
    }
    /* timing: a forgery wrong in the first tag byte vs one wrong only in the last */
    const uint8_t payload[] = "ARM seq=42";
    size_t len = sizeof payload - 1;
    uint32_t tag = (uint32_t)siphash24(key, payload, len);
    uint8_t early[16], late[16];
    for (size_t k = 0; k < len; k++) early[k] = late[k] = payload[k];
    for (int k = 0; k < MAC_TAG; k++) early[len + k] = late[len + k] = (uint8_t)(tag >> (8 * k));
    early[len] ^= 0xFF;
    late[len + MAC_TAG - 1] ^= 0xFF;
    uint32_t a = cycles_of(early, len + MAC_TAG, key), b = cycles_of(late, len + MAC_TAG, key);
    uint32_t gap = a > b ? a - b : b - a;   /* the measurement itself wobbles by a few cycles */
    puts(gap <= 16 ? "timing does not depend on where the tag differs" : "timing leaks where the tag differs");
    return 0;
}
