#include <dirent.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/stat.h>

typedef struct {
    char name[64];
    long size;
} Entry;

static int by_name(const void *a, const void *b) {
    return strcmp(((const Entry *)a)->name, ((const Entry *)b)->name);
}

int list_dir(const char *path) {
    DIR *d = opendir(path);
    if (!d) return -1;
    Entry entries[64];
    int n = 0;
    struct dirent *e;
    while ((e = readdir(d)) && n < 64) {
        char full[256];
        struct stat st;
        snprintf(full, sizeof full, "%s/%s", path, e->d_name);
        if (stat(full, &st) != 0 || !S_ISREG(st.st_mode)) continue;
        snprintf(entries[n].name, sizeof entries[n].name, "%s", e->d_name);
        entries[n++].size = (long)st.st_size;
    }
    closedir(d);
    qsort(entries, (size_t)n, sizeof entries[0], by_name);
    for (int i = 0; i < n; i++) printf("%s %ld\n", entries[i].name, entries[i].size);
    return n;
}
