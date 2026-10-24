## Напрям

`strncpy` не годиться: якщо джерело задовге, він не ставить `'\0'`.

## Ключова ідея

Скопіюй `min(len, size − 1)` байтів і постав нуль після них. Випадок `size == 0` — окремо, до будь-якого запису.

## Майже рішення

`size_t len = strlen(src); if (size) { size_t k = len < size - 1 ? len : size - 1; memcpy(dst, src, k); dst[k] = '\0'; } return len;`
