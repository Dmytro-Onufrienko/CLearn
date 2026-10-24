#include <stdint.h>
#include <stdio.h>
#include <string.h>
#include <clearn.h>

size_t format_int(int32_t v, char *buf);

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        long v;
        if (scanf("%ld", &v) != 1) return 1;
        char buf[12];
        memset(buf, '#', sizeof buf);
        size_t len = format_int((int32_t)v, buf);
        if (len < sizeof buf && buf[len] == '\0' && strlen(buf) == len) printf("%s %zu\n", buf, len);
        else puts("bad string");
    }
    clearn_measure_end();
    return 0;
}
