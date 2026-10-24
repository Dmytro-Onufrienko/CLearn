## Напрям

Індекс регістра — `pin / 8` (або `pin >> 3`), зсув — `4 * (pin % 8)`.

## Ключова ідея

Поле треба очистити: `reg &= ~(0xFu << shift)`, і лише потім `reg |= (af & 0xFu) << shift`.

## Майже рішення

`unsigned shift = 4 * (pin % 8); port->AFR[pin / 8] = (port->AFR[pin / 8] & ~(0xFu << shift)) | ((af & 0xFu) << shift);` і читання `(port->AFR[pin / 8] >> shift) & 0xFu`.
