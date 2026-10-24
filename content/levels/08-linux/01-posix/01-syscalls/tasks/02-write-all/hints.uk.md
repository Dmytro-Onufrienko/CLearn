## Напрям

Лічильник записаного `done`; цикл, поки `done < n`, з `sys_write(fd, (const char *)buf + done, n - done)`.

## Ключова ідея

−1 з `errno == EINTR` — не помилка, а прохання повторити; будь-яке інше −1 — справжня помилка.

## Майже рішення

`ssize_t w = sys_write(…); if (w < 0) { if (errno == EINTR) continue; return -1; } done += (size_t)w;`
