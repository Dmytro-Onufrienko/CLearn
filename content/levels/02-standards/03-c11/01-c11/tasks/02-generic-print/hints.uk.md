## Напрям

Напиши маленьку функцію друку для кожного типу (`static inline` у заголовку), а `_Generic` хай обирає потрібну.

## Ключова ідея

`_Generic((x), int: print_int, double: print_double, …)(x)` — результат вибору є функцією, і її одразу викликають з `x`. Масив `char[32]` у `_Generic` перетворюється на `char *`.

## Майже рішення

Варіанти `char *: print_str, const char *: print_str, bool: print_bool`; `print_bool` друкує `v ? "true" : "false"`.
