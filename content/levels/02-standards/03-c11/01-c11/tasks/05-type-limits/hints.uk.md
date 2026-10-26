## Напрям

`_Generic((x), тип: вираз, …)` обирає вираз за типом `x` під час компіляції, не обчислюючи `x`. Потрібні два таких вибори — для мінімуму і для максимуму.

## Ключова ідея

У `<limits.h>` є пара констант для кожного типу: `SCHAR_MIN`/`SCHAR_MAX`, `UCHAR_MAX`, `SHRT_MIN`/`SHRT_MAX`, `USHRT_MAX`, `INT_MIN`/`INT_MAX`, `UINT_MAX`, `LLONG_MIN`/`LLONG_MAX`, `ULLONG_MAX`. Мінімум беззнакових — 0. `signed char` і `char` — різні типи для `_Generic`.

## Майже рішення

`#define MAX_OF(x) _Generic((x), signed char: SCHAR_MAX, unsigned char: UCHAR_MAX, short: SHRT_MAX, …, unsigned long long: ULLONG_MAX)` і так само `MIN_OF`.
