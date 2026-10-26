## Напрям

Додавай у локальну змінну `int32_t`, а не одразу в `*out`: тоді при переповненні `*out` лишиться незмінним.

## Ключова ідея

`ckd_add(&acc, acc, v[i])` повертає `true`, якщо сума не вміщується в тип `acc`, — тоді одразу `return false`. Перевірку `out == nullptr` зроби на самому початку.

## Майже рішення

`if (out == nullptr || (v == nullptr && n > 0)) return false; int32_t acc = 0; for (…) if (ckd_add(&acc, acc, v[i])) return false; *out = acc; return true;`
