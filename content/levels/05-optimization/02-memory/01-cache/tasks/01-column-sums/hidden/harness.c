#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

void column_sums(const int32_t *m, size_t rows, size_t cols, int64_t *sums);

int main(void) {
    size_t rows, cols;
    if (scanf("%zu %zu", &rows, &cols) != 2) return 1;
    int32_t *m = malloc((rows * cols ? rows * cols : 1) * sizeof *m);
    int64_t *sums = malloc((cols ? cols : 1) * sizeof *sums);
    if (!m || !sums) return 1;
    for (size_t i = 0; i < rows * cols; i++) {
        long v;
        if (scanf("%ld", &v) != 1) return 1;
        m[i] = (int32_t)v;
    }
    clearn_measure_begin();
    column_sums(m, rows, cols, sums);
    clearn_measure_end();
    for (size_t j = 0; j < cols && j < 8; j++) printf(j + 1 < cols && j + 1 < 8 ? "%lld " : "%lld\n", (long long)sums[j]);
    free(m);
    free(sums);
    return 0;
}
