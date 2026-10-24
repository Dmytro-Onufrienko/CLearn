#include <stdint.h>
#include <stdlib.h>

size_t longest_stable(const int32_t *a, size_t n, int32_t d) {
    size_t best = 0;
    for (size_t i = 0; i < n; i++) {
        int32_t lo = a[i], hi = a[i];
        for (size_t j = i; j < n; j++) {
            if (a[j] < lo) lo = a[j];
            if (a[j] > hi) hi = a[j];
            if ((int64_t)hi - lo > d) break;
            if (j - i + 1 > best) best = j - i + 1;
        }
    }
    return best;
}
