#include <stdlib.h>

#include "log.h"

Log *log_push(Log *log, int16_t value) {
    if (!log || log->len == log->cap) {
        size_t cap = log ? 2 * log->cap : 4;
        Log *grown = malloc(sizeof *grown + cap * sizeof grown->items[0]);
        if (grown && log) grown->len = log->len;
        free(log);
        if (!grown) return NULL;
        if (!log) grown->len = 0;
        grown->cap = cap;
        log = grown;
    }
    log->items[log->len++] = value;
    return log;
}
