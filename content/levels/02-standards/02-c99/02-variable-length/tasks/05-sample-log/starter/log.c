#include <stdlib.h>

#include "log.h"

Log *log_push(Log *log, int16_t value) {
    (void)value;
    return log;
}
