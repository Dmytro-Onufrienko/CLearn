#include <stdlib.h>

#include "telemetry.h"

struct Dispatcher {
    int dummy;   /* your fields */
};

Dispatcher *td_create(void) {
    return calloc(1, sizeof(Dispatcher));
}

void td_destroy(Dispatcher *d) {
    free(d);
}

enum td_error td_handle(Dispatcher *d, const Packet *p) {
    return TD_BAD_TYPE;
}

size_t td_report(const Dispatcher *d, void (*row)(uint32_t id, unsigned count, int32_t min, int32_t max)) {
    return 0;
}

size_t td_alerts(const Dispatcher *d, Alert *out) {
    return 0;
}

const char *td_error_text(enum td_error e) {
    return "unknown error";
}
