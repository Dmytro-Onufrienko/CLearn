---
title: "Табличний CRC-32"
---

Напиши табличний **CRC-32** (Ethernet, ZIP):

```c
void crc32_init(void);                            /* fill the 256-entry table once */
uint32_t crc32(const uint8_t *data, size_t n);
```

Параметри: віддзеркалений поліном 0xEDB88320, початкове значення 0xFFFFFFFF, фінальний XOR 0xFFFFFFFF.

- `crc32_init` для кожного i від 0 до 255 рахує 8 кроків `c = (c & 1) ? (c >> 1) ^ 0xEDB88320 : c >> 1` і зберігає
  результат у таблиці;
- `crc32` обробляє байт за один пошук: `crc = table[(crc ^ byte) & 0xFF] ^ (crc >> 8)`.

Контрольний вектор: `"123456789"` → `cbf43926`.

```
1
123456789
```

Відповідь: `cbf43926`.
