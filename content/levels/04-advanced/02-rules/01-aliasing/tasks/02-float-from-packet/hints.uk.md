## Напрям

Два кроки: байти → `uint32_t` у правильному порядку, потім `uint32_t` → `float`.

## Ключова ідея

`memcpy(&f, bytes, 4)` скопіював би байти в порядку **платформи** — на little-endian вийде інше число.

## Майже рішення

`uint32_t u = (uint32_t)bytes[0] << 24 | (uint32_t)bytes[1] << 16 | (uint32_t)bytes[2] << 8 | bytes[3]; float f; memcpy(&f, &u, sizeof f); return f;`
