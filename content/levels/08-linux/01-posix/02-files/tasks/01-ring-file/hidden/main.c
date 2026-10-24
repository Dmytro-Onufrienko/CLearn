#include <fcntl.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/stat.h>
#include <unistd.h>

#include "rlog.h"

typedef struct {
    uint32_t seq;
    char msg[29];
} Rec;

static int by_seq(const void *a, const void *b) {
    uint32_t x = ((const Rec *)a)->seq, y = ((const Rec *)b)->seq;
    return (x > y) - (x < y);
}

int main(void) {
    unsigned capacity;
    if (scanf("%u", &capacity) != 1 || capacity == 0 || capacity > 16) return 1;
    getchar();
    int fd = open("journal.bin", O_RDWR | O_CREAT | O_TRUNC, 0644);
    if (fd < 0) return 1;
    char line[64];
    uint32_t seq = 0;
    while (fgets(line, sizeof line, stdin)) {
        line[strcspn(line, "\n")] = '\0';
        rlog_write(fd, capacity, seq++, line);
    }
    struct stat st;
    fstat(fd, &st);
    printf("size %ld\n", (long)st.st_size);
    Rec recs[16];
    unsigned n = 0;
    for (unsigned slot = 0; slot < capacity && (off_t)(slot + 1) * RLOG_RECORD <= st.st_size; slot++) {
        unsigned char raw[RLOG_RECORD];
        if (pread(fd, raw, RLOG_RECORD, (off_t)slot * RLOG_RECORD) != RLOG_RECORD) return 1;
        recs[n].seq = raw[0] | raw[1] << 8 | raw[2] << 16 | (uint32_t)raw[3] << 24;
        memcpy(recs[n].msg, raw + 4, 28);
        recs[n].msg[28] = '\0';
        n++;
    }
    qsort(recs, n, sizeof recs[0], by_seq);
    for (unsigned i = 0; i < n; i++) printf("%lu %s\n", (unsigned long)recs[i].seq, recs[i].msg);
    close(fd);
    return 0;
}
