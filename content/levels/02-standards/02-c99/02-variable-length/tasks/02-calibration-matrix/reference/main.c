#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 1) return 1;
    int (*m)[n] = malloc(n * sizeof *m);
    if (!m) return 1;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            if (scanf("%d", &m[i][j]) != 1) return 1;
    for (int j = 0; j < n; j++) {
        for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", m[i][j]);
        printf("\n");
    }
    free(m);
    return 0;
}
