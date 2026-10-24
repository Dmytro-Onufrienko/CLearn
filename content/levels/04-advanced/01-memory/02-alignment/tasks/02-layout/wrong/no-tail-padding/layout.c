#include "layout.h"

static size_t round_up(size_t x, size_t a) {
    return (x + a - 1) & ~(a - 1);
}

size_t layout(const Field *f, size_t n, size_t *offsets) {
    size_t end = 0;
    for (size_t i = 0; i < n; i++) {
        offsets[i] = round_up(end, f[i].align);
        end = offsets[i] + f[i].size;
    }
    return end;
}
