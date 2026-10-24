#ifndef ERRORS_H
#define ERRORS_H

#define ERRORS(X)                          \
    X(OK, "ok")                            \
    X(TIMEOUT, "no reply from the device") \
    X(CRC, "checksum mismatch")            \
    X(RANGE, "value out of range")         \
    X(BUSY, "bus is busy")

#define AS_ENUM(name, text) ERR_##name,
#define AS_NAME(name, text) "ERR_" #name,
#define AS_TEXT(name, text) text,

enum error { ERRORS(AS_ENUM) ERR_COUNT };

static inline const char *error_name(int code) {
    static const char *const NAMES[] = { ERRORS(AS_NAME) };
    return code >= 0 && code < ERR_COUNT ? NAMES[code] : "ERR_UNKNOWN";
}

static inline const char *error_text(int code) {
    static const char *const TEXTS[] = { ERRORS(AS_TEXT) };
    return code >= 0 && code < ERR_COUNT ? TEXTS[code] : "unknown error";
}

#undef AS_ENUM
#undef AS_NAME
#undef AS_TEXT

#endif
