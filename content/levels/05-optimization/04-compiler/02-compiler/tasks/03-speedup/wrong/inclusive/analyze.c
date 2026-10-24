#include "analyze.h"

void analyze(const int32_t *x, size_t n, int32_t threshold, Report *r) {
    r->alerts = 0;
    r->first = -1;
    int64_t sum = x[0];
    for (size_t i = 1; i < n; i++) {
        int64_t d = (int64_t)x[i] * (int64_t)i - sum;
        if (d < 0) d = -d;
        if (d >= (int64_t)threshold * (int64_t)i) {
            if (r->alerts == 0) r->first = (long)i;
            r->alerts++;
        }
        sum += x[i];
    }
    r->mean = (double)sum / (double)n;
}
