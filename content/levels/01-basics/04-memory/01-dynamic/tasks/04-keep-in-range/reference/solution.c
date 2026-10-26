#include <stdlib.h>

int *keep_in_range(const int *a, int n, int lo, int hi, int *count) {
    int k = 0;
    for (int i = 0; i < n; i++)
        if (a[i] >= lo && a[i] <= hi) k++;
    *count = 0;
    if (k == 0) return NULL;
    int *out = malloc(k * sizeof *out);
    if (!out) return NULL;
    int j = 0;
    for (int i = 0; i < n; i++)
        if (a[i] >= lo && a[i] <= hi) out[j++] = a[i];
    *count = k;
    return out;
}
