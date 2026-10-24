## Напрям

Розмір блоку — заголовок плюс дані: `sizeof(Frame) + len * sizeof(int16_t)`.

## Ключова ідея

`memcpy` рахує в байтах: третій аргумент — `len * sizeof f->data[0]`, а не `len`.

## Майже рішення

`Frame *f = malloc(sizeof *f + len * sizeof f->data[0]); if (!f) return NULL; f->id = id; f->len = len; memcpy(f->data, values, len * sizeof f->data[0]); return f;`
