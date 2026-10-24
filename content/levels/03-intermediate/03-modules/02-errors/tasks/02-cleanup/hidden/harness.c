#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <clearn.h>

#include "resources.h"

static int files, blocks, fail_alloc;

FILE *res_open(const char *path, const char *mode) {
    FILE *f = fopen(path, mode);
    if (f) files++;
    return f;
}

void res_close(FILE *f) {
    if (!f) return;
    fclose(f);
    files--;
}

void *res_alloc(size_t size) {
    if (fail_alloc) return NULL;
    void *p = malloc(size ? size : 1);
    if (p) blocks++;
    return p;
}

void res_free(void *p) {
    if (!p) return;
    free(p);
    blocks--;
}

int main(void) {
    char mode[16];
    if (!fgets(mode, sizeof mode, stdin)) return 1;
    mode[strcspn(mode, "\n")] = '\0';
    if (strcmp(mode, "no-input") != 0) {
        FILE *in = fopen("in.txt", "wb");
        if (!in) return 1;
        char buf[4096];
        size_t k;
        while ((k = fread(buf, 1, sizeof buf, stdin)) > 0) fwrite(buf, 1, k, in);
        fclose(in);
    }
    fail_alloc = strcmp(mode, "fail-alloc") == 0;
    const char *out_path = strcmp(mode, "fail-out") == 0 ? "missing/out.txt" : "out.txt";
    clearn_measure_begin();
    int rc = convert("in.txt", out_path);
    clearn_measure_end();
    printf("rc %d\nopen files %d, blocks %d\n", rc, files, blocks);
    if (rc == 0) {
        FILE *out = fopen(out_path, "rb");
        if (!out) return 1;
        int c;
        while ((c = fgetc(out)) != EOF) putchar(c);
        fclose(out);
    }
    return 0;
}
