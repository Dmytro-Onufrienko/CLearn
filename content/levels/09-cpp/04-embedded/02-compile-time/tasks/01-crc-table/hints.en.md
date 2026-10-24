## Direction

A `constexpr` function is an ordinary function with loops: `std::array<std::uint8_t, 256> table{};`, two nested loops, `return table;`.

## Key idea

The shift `c << 1` gives an `int`: cut it to a byte with `static_cast<std::uint8_t>(…)` at every step, otherwise the high bits spoil the next steps.

## Near solution

`c = static_cast<std::uint8_t>(c & 0x80 ? (c << 1) ^ poly : c << 1);` and `for (std::uint8_t byte : data) crc = crc8_table[crc ^ byte];`
