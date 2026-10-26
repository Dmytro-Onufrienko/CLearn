#include <stdio.h>

static unsigned char crc8_step(unsigned char crc, unsigned char byte);

int main(void) {
    long n;
    unsigned char crc = 0;
    if (scanf("%ld", &n) != 1) return 1;
    for (long i = 0; i < n; i++) {
        unsigned b;
        if (scanf("%x", &b) != 1) return 1;
        crc = crc8_step(crc, (unsigned char)b);
    }
    printf("%02x\n", crc);
    return 0;
}

static unsigned char crc8_step(unsigned char crc, unsigned char byte) {
    crc ^= byte;
    for (int bit = 0; bit < 8; bit++) crc = (unsigned char)(crc & 0x80 ? (crc << 1) ^ 0x07 : crc << 1);
    return crc;
}
