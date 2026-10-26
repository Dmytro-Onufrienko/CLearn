#ifndef LOG_H
#define LOG_H

#include <stddef.h>
#include <stdint.h>

typedef struct {
    size_t len;        /* values stored */
    size_t cap;        /* values that fit without growing */
    int16_t items[];
} Log;

/* Appends value; log may be NULL (an empty log). Returns the log (it may have moved), or NULL when out of memory -
   then the old log stays valid. The caller frees the log with one free(). */
Log *log_push(Log *log, int16_t value);

#endif
