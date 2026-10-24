#include <stdbool.h>
#include <stdint.h>
#include <stdlib.h>

bool has_pair(int32_t *a, size_t n, int64_t target) {
    for (size_t i = 0; i < n; i++)
        for (size_t j = i + 1; j < n; j++)
            if ((int64_t)a[i] + a[j] == target) return true;
    return false;
}
