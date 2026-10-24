## Direction

The table is `static uint32_t table[256];` in `crc32.c`.

## Key idea

The reflected variant shifts **right** and tests the low bit — so the byte goes into the register's low bits: `(crc ^ byte) & 0xFF`.

## Near solution

Do not forget the final XOR: `return crc ^ 0xFFFFFFFFu;` — without it the vector gives `340bc6d9`.
