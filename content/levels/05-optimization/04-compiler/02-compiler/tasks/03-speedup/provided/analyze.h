#ifndef ANALYZE_H
#define ANALYZE_H

#include <stddef.h>
#include <stdint.h>

typedef struct {
    size_t alerts;   /* readings i >= 1 farther than threshold from the mean of x[0..i-1] */
    long first;      /* the index of the first alert, or -1 */
    double mean;     /* the mean of all readings */
} Report;

void analyze(const int32_t *x, size_t n, int32_t threshold, Report *r);

#endif
