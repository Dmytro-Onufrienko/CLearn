## Напрям

`struct pollfd p = { .fd = fd, .events = POLLIN };` і `poll(&p, 1, ms)`.

## Ключова ідея

`poll` повертає 0 — час вийшов, `read` не викликати; більше 0 — `read` не заблокується (навіть на кінці даних він одразу поверне 0).

## Майже рішення

`do r = poll(&p, 1, ms); while (r < 0 && errno == EINTR); if (r < 0) return -1; if (r == 0) return -2; return read(fd, buf, n);`
