## Напрям

Шістнадцяткове число читає `scanf("%x", &v)` у `unsigned`.

## Ключова ідея

Запиши число в `value`, прочитай `bytes[0]`…`bytes[3]`. Порядок у пам'яті little-endian: молодший байт перший.

## Майже рішення

`union packet p; p.value = v; printf("%02x %02x %02x %02x\n", p.bytes[0], p.bytes[1], p.bytes[2], p.bytes[3]);`
