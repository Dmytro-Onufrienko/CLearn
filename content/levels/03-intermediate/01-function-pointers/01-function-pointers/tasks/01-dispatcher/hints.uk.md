## Напрям

`static const Handler TABLE[CMD_COUNT] = { … };` — масив вказівників на функції.

## Ключова ідея

Порядок у `enum` не збігається з порядком у списку функцій — заповнюй за іменами: `[CMD_ARM] = cmd_arm`.

## Майже рішення

`if (code >= CMD_COUNT) return -1; return TABLE[code](arg);`
