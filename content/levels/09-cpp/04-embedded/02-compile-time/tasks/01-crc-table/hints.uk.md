## Напрям

`constexpr`-функція — звичайна функція з циклами: `std::array<std::uint8_t, 256> table{};`, два вкладені цикли, `return table;`.

## Ключова ідея

Зсув `c << 1` дає `int`: обріж до байта `static_cast<std::uint8_t>(…)` на кожному кроці, інакше старші біти зіпсують наступні кроки.

## Майже рішення

`c = static_cast<std::uint8_t>(c & 0x80 ? (c << 1) ^ poly : c << 1);` і `for (std::uint8_t byte : data) crc = crc8_table[crc ^ byte];`
