#include <stdint.h>
#include <stdlib.h>

size_t longest_stable(const int32_t *a, size_t n, int32_t d) {
    if (n == 0) return 0;
    size_t best = 1, run = 1;
    for (size_t i = 1; i < n; i++) {
        int64_t diff = (int64_t)a[i] - a[i - 1];
        if (diff < 0) diff = -diff;
        run = diff <= d ? run + 1 : 1;
        if (run > best) best = run;
    }
    return best;
}
