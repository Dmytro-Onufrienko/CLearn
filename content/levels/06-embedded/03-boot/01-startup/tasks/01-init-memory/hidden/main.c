#include <stdint.h>
#include <stdio.h>

int32_t answer = 42;
uint8_t table[4] = { 1, 2, 3, 4 };
uint32_t zeroed[8];
static int calls;

int main(void) {
    calls++;
    uint32_t z = 0;
    for (int i = 0; i < 8; i++) z |= zeroed[i];
    printf("%ld %u %u %u %u %08lx %d\n", (long)answer, table[0], table[1], table[2], table[3], (unsigned long)z, calls);
    return 0;
}
