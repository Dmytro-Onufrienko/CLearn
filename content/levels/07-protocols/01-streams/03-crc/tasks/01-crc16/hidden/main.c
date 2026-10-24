#include <stdint.h>
#include <stdio.h>
#include <string.h>

uint16_t crc16(const uint8_t *data, size_t n);

int main(void) {
    int q;
    char line[96];
    if (scanf("%d", &q) != 1) return 1;
    getchar();

    for (int i = 0; i < q; i++) {
        if (!fgets(line, sizeof line, stdin)) return 1;
        line[strcspn(line, "\n")] = '\0';
        printf("%04x\n", crc16((const uint8_t *)line, strlen(line)));
    }
    return 0;
}
