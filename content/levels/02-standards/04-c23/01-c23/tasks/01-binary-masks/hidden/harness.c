#include <stdint.h>
#include <stdio.h>
#include <clearn.h>

uint8_t pack_status(bool armed, bool gps_fix, unsigned mode);

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        int armed, gps;
        unsigned mode;
        if (scanf("%d %d %u", &armed, &gps, &mode) != 3) return 1;
        printf("%02x\n", (unsigned)pack_status(armed, gps, mode));
    }
    clearn_measure_end();
    return 0;
}
