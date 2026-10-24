#include <stdint.h>
#include <stdlib.h>

static void sift_down(int32_t *h, size_t size, size_t i) {
    for (;;) {
        size_t l = 2 * i + 1, r = l + 1, m = i;
        if (l < size && h[l] < h[m]) m = l;
        if (r < size && h[r] < h[m]) m = r;
        if (m == i) return;
        int32_t t = h[i];
        h[i] = h[m];
        h[m] = t;
        i = m;
    }
}

static void sift_up(int32_t *h, size_t i) {
    while (i > 0 && h[(i - 1) / 2] > h[i]) {
        int32_t t = h[i];
        h[i] = h[(i - 1) / 2];
        h[(i - 1) / 2] = t;
        i = (i - 1) / 2;
    }
}

void top_k(const int32_t *a, size_t n, size_t k, int32_t *out) {
    int32_t *h = malloc(k * sizeof *h);
    if (!h) return;
    for (size_t i = 0; i < k; i++) {
        h[i] = a[i];
        sift_up(h, i);
    }
    for (size_t i = k; i < n; i++)
        if (a[i] > h[0]) {
            h[0] = a[i];
            sift_down(h, k, 0);
        }
    for (size_t i = 0, size = k; size > 0; size--, i++) {
        out[i] = h[0];
        h[0] = h[size - 1];
        sift_down(h, size - 1, 0);
    }
    free(h);
}
