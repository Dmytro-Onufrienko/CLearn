#include <stdint.h>
#include <stdlib.h>

void window_max(const int32_t *a, size_t n, size_t k, int32_t *out) {
    for (size_t i = 0; i + k <= n; i++) {
        int32_t m = a[i];
        for (size_t j = i + 1; j < i + k; j++)
            if (a[j] > m) m = a[j];
        out[i] = m;
    }
}
