#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <clearn.h>

int *merge_logs(const int *a, int na, const int *b, int nb);

int main(void) {
    int na, nb;
    if (scanf("%d", &na) != 1) return 1;
    int *a = malloc((na > 0 ? na : 1) * sizeof *a);
    if (!a) return 1;
    for (int i = 0; i < na; i++)
        if (scanf("%d", &a[i]) != 1) return 1;
    if (scanf("%d", &nb) != 1) return 1;
    int *b = malloc((nb > 0 ? nb : 1) * sizeof *b);
    if (!b) return 1;
    for (int i = 0; i < nb; i++)
        if (scanf("%d", &b[i]) != 1) return 1;
    clearn_measure_begin();
    int *m = merge_logs(a, na, b, nb);
    clearn_measure_end();
    if (na + nb > 0 && !m) {
        puts("no array");
        return 0;
    }
    for (int i = 0; i < na + nb; i++) printf(i ? " %d" : "%d", m[i]);
    printf("\n");
    free(m);
    free(a);
    free(b);
    return 0;
}
