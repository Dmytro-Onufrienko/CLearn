## Напрям

Збери заготовку і прочитай помилку: несумісні типи вказівників на функції.

## Ключова ідея

Функції, що лише читають, отримують `const int32_t *a`. `scale` пише в масив — `const` там бути не може (інакше вона сама не збереться).

## Майже рішення

`static inline int32_t sum(const int32_t *a, size_t n)`, `static inline size_t count_above(const int32_t *a, size_t n, int32_t limit)`, `static inline void scale(int32_t *a, size_t n, int32_t k)`.
