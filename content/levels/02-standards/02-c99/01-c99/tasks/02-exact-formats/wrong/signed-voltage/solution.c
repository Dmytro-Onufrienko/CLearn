#include <inttypes.h>
#include <stdio.h>

void print_frame(uint64_t timestamp_us, int8_t temperature, uint16_t voltage_mv, int32_t altitude_cm) {
    printf("t=%" PRIu64 " temp=%" PRId8 " v=%" PRId16 " alt=%" PRId32 "\n", timestamp_us, temperature, (int16_t)voltage_mv, altitude_cm);
}
