#ifndef RLOG_H
#define RLOG_H

#include <stdint.h>

#define RLOG_RECORD 32   /* 4 bytes seq (little-endian) + 28 bytes message, zero-padded */

/* Writes record seq into slot seq % capacity of the open file fd. */
void rlog_write(int fd, unsigned capacity, uint32_t seq, const char *msg);

#endif
