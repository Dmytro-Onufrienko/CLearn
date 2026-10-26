#include <stdio.h>

int append_record(const char *path, int t, int alt) {
    FILE *f = fopen(path, "a");
    if (!f) return -1;
    fprintf(f, "%d %d\n", t, alt);
    fclose(f);
    return 0;
}
