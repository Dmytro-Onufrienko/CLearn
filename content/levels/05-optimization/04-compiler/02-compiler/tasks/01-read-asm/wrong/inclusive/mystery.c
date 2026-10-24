#include <stdint.h>

int mystery(const int16_t *a, int n, int limit) {
    int count = 0;
    for (int i = 0; i < n; i++)
        if (a[i] >= limit || a[i] <= -limit) count++;
    return count;
}
