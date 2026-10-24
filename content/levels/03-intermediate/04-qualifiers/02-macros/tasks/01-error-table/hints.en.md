## Direction

`#define ERRORS(X) X(OK, "ok") X(TIMEOUT, "no reply from the device") …` — the list once.

## Key idea

`#define AS_ENUM(name, text) ERR_##name,` for the `enum`; `#define AS_NAME(name, text) "ERR_" #name,` for the names (adjacent strings glue together); `#define AS_TEXT(name, text) text,` for descriptions.

## Near solution

`static inline const char *error_name(int code) { static const char *const NAMES[] = { ERRORS(AS_NAME) }; return code >= 0 && code < ERR_COUNT ? NAMES[code] : "ERR_UNKNOWN"; }`
