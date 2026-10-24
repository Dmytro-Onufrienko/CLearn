#include <stdio.h>

#include "log.h"

static char entries[LOG_CAPACITY][32];
static size_t count;

void log_add(const char *msg) {
    snprintf(entries[count % LOG_CAPACITY], sizeof entries[0], "%s", msg);
    count++;
}

size_t log_count(void) {
    return count;
}

void log_print(void) {
    size_t kept = count < LOG_CAPACITY ? count : LOG_CAPACITY;
    for (size_t i = 0; i < kept; i++) printf("#%zu %s\n", i + 1, entries[i]);
}

void log_clear(void) {
    count = 0;
}
