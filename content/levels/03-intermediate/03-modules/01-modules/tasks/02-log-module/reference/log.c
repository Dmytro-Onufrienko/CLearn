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
    size_t first = count > LOG_CAPACITY ? count - LOG_CAPACITY : 0;
    for (size_t i = first; i < count; i++) printf("#%zu %s\n", i + 1, entries[i % LOG_CAPACITY]);
}

void log_clear(void) {
    count = 0;
}
