## Direction

Write the bytes one after another into `out[n++]`; `custom_mode` is `out[n++] = mode >> (8 * i)` for i = 0…3.

## Key idea

The CRC covers `out[1]` to the last payload byte (excluding `0xFE`), then one more step with `CRC_EXTRA`.

## Near solution

`uint16_t crc = 0xFFFF; for (i = 1; i < n; i++) crc = crc_accumulate(out[i], crc); crc = crc_accumulate(50, crc); out[n++] = crc & 0xFF; out[n++] = crc >> 8;`
