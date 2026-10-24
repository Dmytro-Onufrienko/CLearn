#include <stdint.h>
#include <stdlib.h>

void window_max(const int32_t *a, size_t n, size_t k, int32_t *out) {
    size_t *dq = malloc(n * sizeof *dq);
    if (!dq) return;
    size_t head = 0, tail = 0;
    for (size_t i = 0; i < n; i++) {
        while (tail > head && a[dq[tail - 1]] <= a[i]) tail--;
        dq[tail++] = i;
        if (dq[head] + k <= i) head++;
        if (i + 1 >= k) out[i + 1 - k] = a[dq[head]];
    }
    free(dq);
}
