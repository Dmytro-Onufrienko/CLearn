## Direction

The register is `uint16_t crc = 0xFFFF;`.

## Key idea

The high-bit test is `crc & 0x8000`; a shift in `int` gives 17 bits, so cast the result to `uint16_t`.

## Near solution

`for (int bit = 0; bit < 8; bit++) crc = (uint16_t)(crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1);`
