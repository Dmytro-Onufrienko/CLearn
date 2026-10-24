#ifndef LOG_H
#define LOG_H

#include <stddef.h>

#define LOG_CAPACITY 3

void log_add(const char *msg);   /* up to 31 characters, longer ones are cut */
size_t log_count(void);          /* messages added since the start or the last clear */
void log_print(void);            /* the kept messages, oldest first: "#k message" */
void log_clear(void);

#endif
