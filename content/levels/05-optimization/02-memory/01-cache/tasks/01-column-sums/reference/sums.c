#include <stdint.h>
#include <stddef.h>

void column_sums(const int32_t *m, size_t rows, size_t cols, int64_t *sums) {
    for (size_t j = 0; j < cols; j++) sums[j] = 0;
    for (size_t i = 0; i < rows; i++) {
        const int32_t *row = m + i * cols;
        for (size_t j = 0; j < cols; j++) sums[j] += row[j];
    }
}
