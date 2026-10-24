#ifndef TELEMETRY_H
#define TELEMETRY_H

#include <stddef.h>
#include <stdint.h>

#define TD_ERRORS(X)                            \
    X(OK, "ok")                                 \
    X(BAD_TYPE, "unknown packet type")          \
    X(UNKNOWN_SENSOR, "sensor not registered")  \
    X(DUPLICATE, "sensor already registered")   \
    X(OUT_OF_RANGE, "value out of range")       \
    X(NO_MEMORY, "out of memory")

enum td_error {
#define X(name, text) TD_##name,
    TD_ERRORS(X)
#undef X
    TD_ERROR_COUNT
};

typedef struct {
    uint8_t type;     /* 0 registration, 1 reading, 2 reset */
    uint32_t id;
    int32_t value;
} Packet;

typedef struct {
    uint32_t id;
    int32_t value;
} Alert;

#define TD_ALERT_CAPACITY 4

typedef struct Dispatcher Dispatcher;

Dispatcher *td_create(void);
void td_destroy(Dispatcher *d);
enum td_error td_handle(Dispatcher *d, const Packet *p);
/* Calls row for every sensor in registration order; returns the number of sensors. */
size_t td_report(const Dispatcher *d, void (*row)(uint32_t id, unsigned count, int32_t min, int32_t max));
/* Copies the kept alerts, oldest first, into out (room for TD_ALERT_CAPACITY); returns their number. */
size_t td_alerts(const Dispatcher *d, Alert *out);
const char *td_error_text(enum td_error e);

#endif
