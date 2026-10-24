---
title: "Результат замість коду помилки"
---

Розбір пакета повертає не −1, а **причину** помилки. `result.hpp` (не змінюй) — невеликий `Result<T, E>` з інтерфейсом
`std::expected` із C++23: `Result<Packet, Error>` створюється з `Packet` (успіх) або через `Result<…>::fail(Error::…)`.
Заголовок `packet.hpp` (не змінюй):

```cpp
enum class Error { TooShort, BadHeader, BadLength, BadChecksum };

struct Packet {
    std::uint8_t type;
    std::uint8_t len;
    std::array<std::uint8_t, 16> payload;
};

Result<Packet, Error> parse_packet(std::span<const std::uint8_t> bytes);
```

Пакет: `0xFE`, `len`, `type`, `len` байтів даних, контрольна сума = (`len` + `type` + усі дані) mod 256. Перевіряй **у
такому порядку**:

1. менше 4 байтів — `TooShort`;
2. перший байт не `0xFE` — `BadHeader`;
3. `len > 16` або розмір не дорівнює `len + 4` — `BadLength`;
4. сума не збігається — `BadChecksum`;
5. інакше — пакет.

Кожен рядок вводу — байти пакета в шістнадцятковому вигляді.

```
fe 02 21 10 20 53
fe 01
aa 00 01 01
fe 03 05 01 02 03 00
```

Відповідь:

```
ok type 0x21 len 2 [10 20]
error too-short
error bad-header
error bad-checksum
```
