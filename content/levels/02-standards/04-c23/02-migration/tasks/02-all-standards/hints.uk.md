## Напрям

Три гілки `#if __STDC_VERSION__ >= 202311L` / `#elif … >= 201112L` / `#else`.

## Ключова ідея

Запасний варіант C99: `typedef char ім'я[(cond) ? 1 : -1];`. Ім'я має бути унікальним для кожного виклику — склей його з `__LINE__` через два рівні макросів (`##` не розкриває аргументи).

## Майже рішення

`#define CAT2(a, b) a##b`, `#define CAT(a, b) CAT2(a, b)`, `#define STATIC_CHECK(c, m) typedef char CAT(static_check_, __LINE__)[(c) ? 1 : -1]`.
