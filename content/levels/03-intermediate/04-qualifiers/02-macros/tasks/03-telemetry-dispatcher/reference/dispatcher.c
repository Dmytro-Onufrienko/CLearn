#include <stdlib.h>

#include "telemetry.h"

typedef struct {
    uint32_t id;
    int32_t limit, min, max;
    unsigned count;
} Sensor;

struct Dispatcher {
    Sensor *sensors;
    size_t count, cap;
    int32_t *slots;   /* index into sensors, -1 when empty */
    size_t slot_count;
    Alert alerts[TD_ALERT_CAPACITY];
    unsigned alert_head, alert_count;
};

static size_t first_slot(uint32_t id, size_t slot_count) {
    return (uint32_t)(id * 2654435761u) & (slot_count - 1);
}

static int32_t *slot_of(const Dispatcher *d, uint32_t id) {
    size_t i = first_slot(id, d->slot_count);
    while (d->slots[i] >= 0 && d->sensors[d->slots[i]].id != id) i = (i + 1) & (d->slot_count - 1);
    return &d->slots[i];
}

static Sensor *find(const Dispatcher *d, uint32_t id) {
    int32_t index = *slot_of(d, id);
    return index >= 0 ? &d->sensors[index] : NULL;
}

static int grow_slots(Dispatcher *d) {
    size_t slot_count = d->slot_count * 2;
    int32_t *slots = malloc(slot_count * sizeof *slots);
    if (!slots) return 0;
    for (size_t i = 0; i < slot_count; i++) slots[i] = -1;
    for (size_t k = 0; k < d->count; k++) {
        size_t i = first_slot(d->sensors[k].id, slot_count);
        while (slots[i] >= 0) i = (i + 1) & (slot_count - 1);
        slots[i] = (int32_t)k;
    }
    free(d->slots);
    d->slots = slots;
    d->slot_count = slot_count;
    return 1;
}

static void push_alert(Dispatcher *d, Alert a) {
    if (d->alert_count < TD_ALERT_CAPACITY) {
        d->alerts[(d->alert_head + d->alert_count++) % TD_ALERT_CAPACITY] = a;
    } else {
        d->alerts[d->alert_head] = a;
        d->alert_head = (d->alert_head + 1) % TD_ALERT_CAPACITY;
    }
}

static enum td_error on_register(Dispatcher *d, const Packet *p) {
    if (p->value <= 0) return TD_OUT_OF_RANGE;
    if (find(d, p->id)) return TD_DUPLICATE;
    if (2 * (d->count + 1) > d->slot_count && !grow_slots(d)) return TD_NO_MEMORY;
    if (d->count == d->cap) {
        size_t cap = d->cap ? 2 * d->cap : 16;
        Sensor *sensors = realloc(d->sensors, cap * sizeof *sensors);
        if (!sensors) return TD_NO_MEMORY;
        d->sensors = sensors;
        d->cap = cap;
    }
    d->sensors[d->count] = (Sensor){ .id = p->id, .limit = p->value };
    *slot_of(d, p->id) = (int32_t)d->count++;
    return TD_OK;
}

static enum td_error on_reading(Dispatcher *d, const Packet *p) {
    Sensor *s = find(d, p->id);
    if (!s) return TD_UNKNOWN_SENSOR;
    if (p->value > s->limit || p->value < -s->limit) {
        push_alert(d, (Alert){ p->id, p->value });
        return TD_OUT_OF_RANGE;
    }
    if (s->count == 0 || p->value < s->min) s->min = p->value;
    if (s->count == 0 || p->value > s->max) s->max = p->value;
    s->count++;
    return TD_OK;
}

static enum td_error on_reset(Dispatcher *d, const Packet *p) {
    Sensor *s = find(d, p->id);
    if (!s) return TD_UNKNOWN_SENSOR;
    s->count = 0;
    return TD_OK;
}

static enum td_error (*const HANDLERS[])(Dispatcher *, const Packet *) = { on_register, on_reading, on_reset };

Dispatcher *td_create(void) {
    Dispatcher *d = calloc(1, sizeof *d);
    if (!d) return NULL;
    d->slot_count = 16;
    d->slots = malloc(d->slot_count * sizeof *d->slots);
    if (!d->slots) {
        free(d);
        return NULL;
    }
    for (size_t i = 0; i < d->slot_count; i++) d->slots[i] = -1;
    return d;
}

void td_destroy(Dispatcher *d) {
    if (!d) return;
    free(d->sensors);
    free(d->slots);
    free(d);
}

enum td_error td_handle(Dispatcher *d, const Packet *p) {
    if (p->type >= sizeof HANDLERS / sizeof HANDLERS[0]) return TD_BAD_TYPE;
    return HANDLERS[p->type](d, p);
}

size_t td_report(const Dispatcher *d, void (*row)(uint32_t id, unsigned count, int32_t min, int32_t max)) {
    for (size_t i = 0; i < d->count; i++) {
        const Sensor *s = &d->sensors[i];
        row(s->id, s->count, s->min, s->max);
    }
    return d->count;
}

size_t td_alerts(const Dispatcher *d, Alert *out) {
    for (unsigned i = 0; i < d->alert_count; i++) out[i] = d->alerts[(d->alert_head + i) % TD_ALERT_CAPACITY];
    return d->alert_count;
}

const char *td_error_text(enum td_error e) {
    static const char *const TEXTS[] = {
#define X(name, text) text,
        TD_ERRORS(X)
#undef X
    };
    return (unsigned)e < TD_ERROR_COUNT ? TEXTS[e] : "unknown error";
}
