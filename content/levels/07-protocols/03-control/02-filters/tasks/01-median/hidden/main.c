#include <stdint.h>
#include <stdio.h>

int16_t median5(const int16_t w[5]);

int main(void) {
    int n;
    int16_t x[64];
    if (scanf("%d", &n) != 1 || n < 5 || n > 64) return 1;
    for (int i = 0; i < n; i++) {
        int v;
        if (scanf("%d", &v) != 1) return 1;
        x[i] = (int16_t)v;
    }
    for (int i = 4; i < n; i++) printf(i + 1 < n ? "%d " : "%d\n", median5(&x[i - 4]));
    return 0;
}
