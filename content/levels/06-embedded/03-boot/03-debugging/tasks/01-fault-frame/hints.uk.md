## Напрям

Порядок у кадрі фіксований: індекс 5 — `lr`, 6 — `pc`, 7 — `xpsr`.

## Ключова ідея

`lr & ~1u` прибирає біт Thumb; `xpsr & 0x3F` — номер винятку; `(exc_return >> 2) & 1` — який стек.

## Майже рішення

`printf("fault pc=%08lx lr=%08lx exception %lu stack %s %s\n", (unsigned long)frame[6], (unsigned long)(frame[5] & ~1u), (unsigned long)(frame[7] & 0x3F), (exc_return & 4) ? "PSP" : "MSP", (frame[7] >> 24 & 1) ? "thumb" : "no-thumb");`
