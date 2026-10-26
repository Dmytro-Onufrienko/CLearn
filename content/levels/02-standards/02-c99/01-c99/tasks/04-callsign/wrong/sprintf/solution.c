#include <inttypes.h>
#include <stdio.h>

int make_callsign(char *buf, size_t cap, const char *unit, uint16_t id) {
    (void)cap;
    return sprintf(buf, "%s-%04" PRIu16, unit, id);
}
