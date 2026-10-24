#ifndef ERRORS_H
#define ERRORS_H

enum error { ERR_OK, ERR_TIMEOUT, ERR_CRC, ERR_RANGE, ERR_BUSY, ERR_COUNT };

static inline const char *error_name(int code) {
    static const char *const NAMES[] = { "ERR_OK", "ERR_TIMEOUT", "ERR_CRC", "ERR_RANGE", "ERR_BUSY" };
    return code >= 0 && code < ERR_COUNT ? NAMES[code] : "ERR_UNKNOWN";
}

static inline const char *error_text(int code) {
    static const char *const TEXTS[] = { "ok", "no reply from the device", "value out of range", "checksum mismatch", "bus is busy" };
    return code >= 0 && code < ERR_COUNT ? TEXTS[code] : "unknown error";
}

#endif
