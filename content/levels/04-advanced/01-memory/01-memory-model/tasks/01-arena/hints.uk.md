## Напрям

Вирівнюй адресу, а не лічильник: `uintptr_t p = (uintptr_t)a->base + a->used;`, потім округли `p` вгору до кратного `align`.

## Ключова ідея

Для степеня двійки: `(p + align - 1) & ~(uintptr_t)(align - 1)`.

## Майже рішення

Новий зсув `offset = aligned - base`. Перевірка без переповнення: `if (offset > a->size || size > a->size - offset) return NULL;`, далі `a->used = offset + size; return a->base + offset;`.
