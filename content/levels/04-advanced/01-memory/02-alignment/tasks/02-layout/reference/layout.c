#include "layout.h"

static size_t round_up(size_t x, size_t a) {
    return (x + a - 1) & ~(a - 1);
}

size_t layout(const Field *f, size_t n, size_t *offsets) {
    size_t end = 0, max_align = 1;
    for (size_t i = 0; i < n; i++) {
        offsets[i] = round_up(end, f[i].align);
        end = offsets[i] + f[i].size;
        if (f[i].align > max_align) max_align = f[i].align;
    }
    return round_up(end, max_align);
}
