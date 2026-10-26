#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <clearn.h>

int append_record(const char *path, int t, int alt);

int main(void) {
    char path[64];
    int q;
    if (scanf("%63s %d", path, &q) != 2) return 1;
    FILE *init = fopen(path, "w");
    if (init) {
        fputs("# flight\n", init);
        fclose(init);
    }
    int rc[100], t[100], alt[100];
    if (q > 100) q = 100;
    for (int i = 0; i < q; i++)
        if (scanf("%d %d", &t[i], &alt[i]) != 2) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) rc[i] = append_record(path, t[i], alt[i]);
    clearn_measure_end();
    for (int i = 0; i < q; i++) printf(i ? " %d" : "%d", rc[i]);
    printf("\n");
    FILE *f = fopen(path, "r");
    if (!f) {
        puts("no file");
        return 0;
    }
    char line[64];
    while (fgets(line, sizeof line, f)) fputs(line, stdout);
    fclose(f);
    return 0;
}
