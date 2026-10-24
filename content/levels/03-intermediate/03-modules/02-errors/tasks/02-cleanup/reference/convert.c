#include <ctype.h>
#include <stdio.h>

#include "resources.h"

int convert(const char *in_path, const char *out_path) {
    int rc = 0;
    char *buf = NULL;
    FILE *out = NULL;
    FILE *in = res_open(in_path, "rb");
    if (!in) return -1;
    long size = -1;
    if (fseek(in, 0, SEEK_END) == 0) size = ftell(in);
    if (size < 0 || fseek(in, 0, SEEK_SET) != 0) {
        rc = -4;
        goto cleanup;
    }
    buf = res_alloc((size_t)size);
    if (!buf) {
        rc = -2;
        goto cleanup;
    }
    if (fread(buf, 1, (size_t)size, in) != (size_t)size) {
        rc = -4;
        goto cleanup;
    }
    out = res_open(out_path, "wb");
    if (!out) {
        rc = -3;
        goto cleanup;
    }
    for (long i = 0; i < size; i++) buf[i] = (char)toupper((unsigned char)buf[i]);
    if (fwrite(buf, 1, (size_t)size, out) != (size_t)size) rc = -4;
cleanup:
    res_close(out);
    res_free(buf);
    res_close(in);
    return rc;
}
