#include <stdio.h>
#include <string.h>

void uart_puts(const char *s);

int main(void) {
    int q;
    char line[64];
    if (scanf("%d", &q) != 1) return 1;
    getchar();
    for (int i = 0; i < q; i++) {
        if (!fgets(line, sizeof line, stdin)) return 1;
        line[strcspn(line, "\n")] = '\0';
        uart_puts(line);
    }
    return 0;
}
