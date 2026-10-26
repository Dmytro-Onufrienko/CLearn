#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
#include <clearn.h>

int save_samples(const char *path, const int16_t *a, int n);

int main(void) {
    char path[64];
    int n;
    if (scanf("%63s %d", path, &n) != 2) return 1;
    int16_t *a = malloc((n > 0 ? n : 1) * sizeof *a);
    if (!a) return 1;
    for (int i = 0; i < n; i++) {
        int v;
        if (scanf("%d", &v) != 1) return 1;
        a[i] = (int16_t)v;
    }
    clearn_measure_begin();
    int rc = save_samples(path, a, n);
    clearn_measure_end();
    printf("%d\n", rc);
    if (rc == 0) {
        FILE *f = fopen(path, "rb");
        if (!f) {
            puts("no file");
            return 0;
        }
        long bytes = 0, sum = 0;
        int16_t v;
        int first = 1;
        while (fread(&v, sizeof v, 1, f) == 1) {
            bytes += sizeof v;
            sum += v;
            if (first) printf("first %d\n", v);
            first = 0;
        }
        bytes += (long)fread(&v, 1, 1, f);
        fclose(f);
        printf("%ld bytes, sum %ld\n", bytes, sum);
    }
    free(a);
    return 0;
}
