#include <ctype.h>
#include <stdio.h>

#include "resources.h"

int convert(const char *in_path, const char *out_path) {
    FILE *in = res_open(in_path, "rb");
    if (!in) return -1;
    if (fseek(in, 0, SEEK_END) != 0) return -4;
    long size = ftell(in);
    if (size < 0 || fseek(in, 0, SEEK_SET) != 0) return -4;
    char *buf = res_alloc((size_t)size);
    if (!buf) return -2;
    if (fread(buf, 1, (size_t)size, in) != (size_t)size) return -4;
    FILE *out = res_open(out_path, "wb");
    if (!out) return -3;
    for (long i = 0; i < size; i++) buf[i] = (char)toupper((unsigned char)buf[i]);
    int rc = fwrite(buf, 1, (size_t)size, out) == (size_t)size ? 0 : -4;
    res_close(out);
    res_free(buf);
    res_close(in);
    return rc;
}
