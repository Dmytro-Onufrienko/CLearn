#include <stdlib.h>

int *merge_logs(const int *a, int na, const int *b, int nb) {
    if (na + nb == 0) return NULL;
    int *m = malloc((na + nb) * sizeof *m);
    if (!m) return NULL;
    int i = 0, j = 0, k = 0;
    while (i < na && j < nb) m[k++] = a[i] <= b[j] ? a[i++] : b[j++];
    while (i < na) m[k++] = a[i++];
    while (j < nb) m[k++] = b[j++];
    return m;
}
