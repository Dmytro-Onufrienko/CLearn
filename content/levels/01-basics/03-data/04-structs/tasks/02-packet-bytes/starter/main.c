#include <stdint.h>
#include <stdio.h>

union packet {
    uint32_t value;
    uint8_t bytes[4];
};

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    /* print the bytes of each number */
    return 0;
}
