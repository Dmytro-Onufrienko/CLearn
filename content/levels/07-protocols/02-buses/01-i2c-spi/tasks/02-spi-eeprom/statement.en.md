---
title: "An SPI EEPROM"
---

SPI1 on the board has a 256-byte 25xx-type EEPROM, chip select on PA4 (active low). In `eeprom.c` write:

```c
void eeprom_write(uint8_t addr, const uint8_t *data, size_t n);
void eeprom_read(uint8_t addr, uint8_t *data, size_t n);
```

Commands: `WREN` 0x06, `WRITE` 0x02 + address + data, `READ` 0x03 + address, `RDSR` 0x05 (bit 0 — a write in
progress). Writes go in **16-byte pages**: bytes past the page boundary wrap to its start. So split a long write at
page boundaries, send `WREN` before each part, and after each one wait until `RDSR` shows the write is done.

SPI1: the port A and SPI1 clocks, PA4 an output (idle high), `SPI1->CR1 = MSTR | SSM | SSI | SPE`, `SPI1->CR2 =
FRXTH | 8-bit frames`.

A hidden program writes a string from an address and reads it back.

```
1a telemetry-log-0042
```

Answer: `telemetry-log-0042`
