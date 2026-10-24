## Напрям

`#define ERRORS(X) X(OK, "ok") X(TIMEOUT, "no reply from the device") …` — список один раз.

## Ключова ідея

`#define AS_ENUM(name, text) ERR_##name,` для `enum`; `#define AS_NAME(name, text) "ERR_" #name,` для назв (рядки поруч склеюються); `#define AS_TEXT(name, text) text,` для описів.

## Майже рішення

`static inline const char *error_name(int code) { static const char *const NAMES[] = { ERRORS(AS_NAME) }; return code >= 0 && code < ERR_COUNT ? NAMES[code] : "ERR_UNKNOWN"; }`
