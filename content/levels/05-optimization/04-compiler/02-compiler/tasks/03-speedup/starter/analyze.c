#include <math.h>
#include <stdlib.h>

#include "analyze.h"

void analyze(const int32_t *x, size_t n, int32_t threshold, Report *r) {
    double *copy = malloc(n * sizeof *copy);
    r->alerts = 0;
    r->first = -1;
    if (!copy) return;
    for (size_t i = 0; i < n; i++) copy[i] = x[i];
    for (size_t i = 1; i < n; i++) {
        double sum = 0;
        for (size_t j = 0; j < i; j++) sum += copy[j];
        double mean = sum / (double)i;
        if (fabs(copy[i] - mean) > threshold) {
            if (r->alerts == 0) r->first = (long)i;
            r->alerts++;
        }
    }
    double total = 0;
    for (size_t i = 0; i < n; i++) total += copy[i];
    r->mean = total / (double)n;
    free(copy);
}
