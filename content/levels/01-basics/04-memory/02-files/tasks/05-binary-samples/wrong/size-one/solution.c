#include <stdio.h>
#include <stdint.h>

int save_samples(const char *path, const int16_t *a, int n) {
    FILE *f = fopen(path, "wb");
    if (!f) return -1;
    size_t written = fwrite(a, 1, n, f);
    fclose(f);
    return written == (size_t)n ? 0 : -1;
}
