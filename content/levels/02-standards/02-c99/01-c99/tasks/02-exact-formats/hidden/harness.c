#include <stdint.h>
#include <stdio.h>
#include <clearn.h>

void print_frame(uint64_t timestamp_us, int8_t temperature, uint16_t voltage_mv, int32_t altitude_cm);

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        unsigned long long t;
        int temp;
        unsigned v;
        long alt;
        if (scanf("%llu %d %u %ld", &t, &temp, &v, &alt) != 4) return 1;
        print_frame(t, (int8_t)temp, (uint16_t)v, (int32_t)alt);
    }
    clearn_measure_end();
    return 0;
}
