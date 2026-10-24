#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

#include "telemetry.h"

static void row(uint32_t id, unsigned count, int32_t min, int32_t max) {
    if (count) printf("%lu %u %ld %ld\n", (unsigned long)id, count, (long)min, (long)max);
    else printf("%lu 0 - -\n", (unsigned long)id);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    Packet *packets = malloc((n > 0 ? n : 1) * sizeof *packets);
    if (!packets) return 1;
    for (int i = 0; i < n; i++) {
        unsigned type;
        unsigned long id;
        long value;
        if (scanf("%u %lu %ld", &type, &id, &value) != 3) return 1;
        packets[i] = (Packet){ (uint8_t)type, (uint32_t)id, (int32_t)value };
    }
    unsigned errors[TD_ERROR_COUNT] = { 0 };
    Dispatcher *d = td_create();
    if (!d) return 1;
    clearn_measure_begin();
    for (int i = 0; i < n; i++) {
        enum td_error e = td_handle(d, &packets[i]);
        if ((unsigned)e < TD_ERROR_COUNT) errors[e]++;
    }
    clearn_measure_end();
    for (int e = 0; e < TD_ERROR_COUNT; e++)
        if (errors[e]) printf("%s: %u\n", td_error_text((enum td_error)e), errors[e]);
    td_report(d, row);
    Alert alerts[TD_ALERT_CAPACITY];
    size_t k = td_alerts(d, alerts);
    for (size_t i = 0; i < k; i++) printf("alert %lu %ld\n", (unsigned long)alerts[i].id, (long)alerts[i].value);
    td_destroy(d);
    free(packets);
    return 0;
}
