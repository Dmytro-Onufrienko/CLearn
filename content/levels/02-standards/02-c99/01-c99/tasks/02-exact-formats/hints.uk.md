## Напрям

`<inttypes.h>` визначає макроси `PRIu64`, `PRId8`, `PRIu16`, `PRId32` — рядки з правильним форматом.

## Ключова ідея

Рядки поруч склеюються: `"t=%" PRIu64 " temp=%" PRId8` — один формат.

## Майже рішення

`printf("t=%" PRIu64 " temp=%" PRId8 " v=%" PRIu16 " alt=%" PRId32 "\n", timestamp_us, temperature, voltage_mv, altitude_cm);` Напруга беззнакова: зі знаковим форматом 40000 перетвориться на від'ємне число.
