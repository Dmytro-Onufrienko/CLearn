## Напрям

Запиши в `uint16_t` значення 1 і подивись на його перший байт через `unsigned char` (або `memcpy`).

## Ключова ідея

`unsigned char` дозволено читати будь-який об'єкт — це не порушує правил аліасингу.

## Майже рішення

`uint16_t one = 1; unsigned char first; memcpy(&first, &one, 1); return first ? "little" : "big";` і `swap32`: `v >> 24 | (v >> 8 & 0xff00) | (v << 8 & 0xff0000) | v << 24`.
