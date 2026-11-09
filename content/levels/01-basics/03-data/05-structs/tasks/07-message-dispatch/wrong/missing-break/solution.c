#include "messages.h"

void apply(State *s, const Msg *m) {
    switch (m->type) {
    case MSG_GPS:
        s->lat_e6 = m->as.gps.lat_e6;
        s->lon_e6 = m->as.gps.lon_e6;
        s->has_fix = 1;
        break;
    case MSG_BATTERY:
        if (m->as.millivolts < s->min_mv) s->min_mv = m->as.millivolts;
        /* fall through */
    case MSG_STATUS:
        s->flags |= m->as.flags;
        break;
    default:
        s->unknown++;
        break;
    }
}
