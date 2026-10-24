---
title: "A CRC table at compile time"
---

CRC-8 from level 7, but now the compiler builds the table. In the file `crc.hpp` write:

```cpp
constexpr std::array<std::uint8_t, 256> make_crc8_table(std::uint8_t poly);
inline constexpr auto crc8_table = make_crc8_table(0x07);
constexpr std::uint8_t crc8(std::span<const std::uint8_t> data);
```

- `make_crc8_table` — for every byte `i`, eight times: if the top bit is 1, shift left and XOR with the polynomial,
  otherwise just shift (the result is cut to 8 bits);
- `crc8` — initial value 0, for every byte `crc = crc8_table[crc ^ byte]`, no reflections and no final XOR;
- **everything `constexpr`**: the hidden program checks the table and the check value `crc8("123456789") == 0xF4` with
  `static_assert` — otherwise it simply does not compile.

Then it computes the CRC of the lines of hex bytes from the input.

```
31 32 33 34 35 36 37 38 39
fe 03 01
```

Answer:

```
crc 0xf4
crc 0x78
```
