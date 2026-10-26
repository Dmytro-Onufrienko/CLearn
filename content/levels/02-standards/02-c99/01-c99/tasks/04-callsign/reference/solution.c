#include <inttypes.h>
#include <stdio.h>

int make_callsign(char *buf, size_t cap, const char *unit, uint16_t id) {
    return snprintf(buf, cap, "%s-%04" PRIu16, unit, id);
}
