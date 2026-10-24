## Direction

`strncpy` will not do: if the source is too long, it does not write `'\0'`.

## Key idea

Copy `min(len, size − 1)` bytes and put a zero after them. Handle `size == 0` separately, before any write.

## Near solution

`size_t len = strlen(src); if (size) { size_t k = len < size - 1 ? len : size - 1; memcpy(dst, src, k); dst[k] = '\0'; } return len;`
