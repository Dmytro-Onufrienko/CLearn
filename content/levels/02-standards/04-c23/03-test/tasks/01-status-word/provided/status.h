#ifndef STATUS_H
#define STATUS_H

#include <stdint.h>

typedef struct {
    bool armed;
    bool failsafe;
    unsigned mode;       /* 0..9 */
    unsigned battery;    /* percent, 0..100 */
} Status;

/* Decodes a status word; false (and *out untouched) for an invalid word or out == nullptr. */
[[nodiscard]] bool decode_status(uint16_t word, Status *out);

#endif
