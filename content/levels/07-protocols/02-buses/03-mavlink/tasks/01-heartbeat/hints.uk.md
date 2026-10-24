## Напрям

Пиши байти по черзі в `out[n++]`; `custom_mode` — `out[n++] = mode >> (8 * i)` для i = 0…3.

## Ключова ідея

CRC — від `out[1]` до останнього байта навантаження (не включаючи `0xFE`), потім ще один крок з `CRC_EXTRA`.

## Майже рішення

`uint16_t crc = 0xFFFF; for (i = 1; i < n; i++) crc = crc_accumulate(out[i], crc); crc = crc_accumulate(50, crc); out[n++] = crc & 0xFF; out[n++] = crc >> 8;`
