#include <string.h>
#include <unistd.h>

#include "rlog.h"

void rlog_write(int fd, unsigned capacity, uint32_t seq, const char *msg) {
    unsigned char rec[RLOG_RECORD] = { 0 };
    for (int i = 0; i < 4; i++) rec[i] = (unsigned char)(seq >> (8 * i));
    size_t len = strlen(msg);
    memcpy(rec + 4, msg, len < 28 ? len : 28);
    (void)capacity;
    lseek(fd, 0, SEEK_END);
    write(fd, rec, RLOG_RECORD);
}
