#include <stdint.h>
#include <stddef.h>

void column_sums(const int32_t *m, size_t rows, size_t cols, int64_t *sums) {
    for (size_t j = 0; j < cols; j++) {
        int32_t s = 0;
        for (size_t i = 0; i < rows; i++) s += m[i * cols + j];
        sums[j] = s;
    }
}
