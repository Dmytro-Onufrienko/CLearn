#ifndef TLM_H
#define TLM_H

#include <stddef.h>
#include <stdint.h>

typedef struct {
    uint64_t time_us;
    int8_t temp;
    uint16_t count;
    int16_t values[];
} Tlm;

/* Formats "t=<time_us> temp=<temp> n=<count> [v1,v2,...]" into buf (at most cap bytes, always terminated when
   cap > 0). Returns the length of the full line, as snprintf does. */
int tlm_format(char *buf, size_t cap, const Tlm *t);

#endif
