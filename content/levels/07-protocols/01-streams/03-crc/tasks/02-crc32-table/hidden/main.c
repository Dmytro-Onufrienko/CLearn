#include <stdint.h>
#include <stdio.h>
#include <string.h>

void crc32_init(void);
uint32_t crc32(const uint8_t *data, size_t n);

int main(void) {
    int q;
    char line[96];
    if (scanf("%d", &q) != 1) return 1;
    getchar();
    crc32_init();
    for (int i = 0; i < q; i++) {
        if (!fgets(line, sizeof line, stdin)) return 1;
        line[strcspn(line, "\n")] = '\0';
        printf("%08lx\n", (unsigned long)crc32((const uint8_t *)line, strlen(line)));
    }
    return 0;
}
