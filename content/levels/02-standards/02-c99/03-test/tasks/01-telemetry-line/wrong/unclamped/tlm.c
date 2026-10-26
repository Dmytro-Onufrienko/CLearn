#include <inttypes.h>
#include <stdio.h>

#include "tlm.h"

int tlm_format(char *buf, size_t cap, const Tlm *t) {
    size_t pos = (size_t)snprintf(buf, cap, "t=%" PRIu64 " temp=%" PRId8 " n=%" PRIu16 " [", t->time_us, t->temp, t->count);
    for (uint16_t i = 0; i < t->count; i++) pos += (size_t)snprintf(buf + pos, cap - pos, i ? ",%" PRId16 : "%" PRId16, t->values[i]);
    pos += (size_t)snprintf(buf + pos, cap - pos, "]");
    return (int)pos;
}
