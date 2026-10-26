#include <inttypes.h>
#include <stdio.h>
#include <string.h>

int make_callsign(char *buf, size_t cap, const char *unit, uint16_t id) {
    snprintf(buf, cap, "%s-%04" PRIu16, unit, id);
    return cap ? (int)strlen(buf) : 0;
}
