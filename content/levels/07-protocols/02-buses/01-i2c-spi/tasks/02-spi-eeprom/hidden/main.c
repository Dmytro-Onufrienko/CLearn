#include <stddef.h>
#include <stdint.h>
#include <stdio.h>
#include <string.h>

void eeprom_write(uint8_t addr, const uint8_t *data, size_t n);
void eeprom_read(uint8_t addr, uint8_t *data, size_t n);

int main(void) {
    char text[40];
    unsigned addr;
    if (scanf("%x %39s", &addr, text) != 2) return 1;
    size_t n = strlen(text);
    eeprom_write((uint8_t)addr, (const uint8_t *)text, n);
    uint8_t back[40];
    eeprom_read((uint8_t)addr, back, n);
    printf("%.*s\n", (int)n, (const char *)back);
    return 0;
}
