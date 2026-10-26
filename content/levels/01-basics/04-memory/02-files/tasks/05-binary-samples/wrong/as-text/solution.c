#include <stdio.h>
#include <stdint.h>

int save_samples(const char *path, const int16_t *a, int n) {
    FILE *f = fopen(path, "w");
    if (!f) return -1;
    for (int i = 0; i < n; i++) fprintf(f, "%d\n", a[i]);
    fclose(f);
    return 0;
}
