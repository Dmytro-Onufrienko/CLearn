#include <stdio.h>

int main(void) {
    printf("int8_t %d %d\n", -(1 << 7), 1 << 7);
    printf("uint8_t 0 %d\n", 1 << 8);
    printf("int16_t %d %d\n", -(1 << 15), 1 << 15);
    printf("uint16_t 0 %d\n", 1 << 16);
    printf("int32_t %d %d\n", -2147483647, 2147483647);
    return 0;
}
