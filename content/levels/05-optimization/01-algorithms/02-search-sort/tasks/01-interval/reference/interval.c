#include <stdint.h>
#include <stddef.h>

size_t find_interval(const int32_t *x, size_t n, int32_t v) {
    size_t lo = 0, hi = n - 1;
    while (hi - lo > 1) {
        size_t mid = lo + (hi - lo) / 2;
        if (x[mid] <= v) lo = mid;
        else hi = mid;
    }
    return lo;
}
