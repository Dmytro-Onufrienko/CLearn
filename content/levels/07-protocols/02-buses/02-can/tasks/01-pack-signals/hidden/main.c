#include <stdbool.h>
#include <stdint.h>
#include <stdio.h>

void pack_status(uint8_t data[8], uint16_t speed, int16_t altitude, uint8_t mode, bool armed);

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    for (int i = 0; i < q; i++) {
        unsigned speed, mode;
        int altitude, armed;
        if (scanf("%u %d %u %d", &speed, &altitude, &mode, &armed) != 4) return 1;
        uint8_t data[8];
        pack_status(data, (uint16_t)speed, (int16_t)altitude, (uint8_t)mode, armed != 0);
        for (int k = 0; k < 8; k++) printf(k < 7 ? "%02x " : "%02x\n", data[k]);
    }
    return 0;
}
