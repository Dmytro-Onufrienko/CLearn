---
title: "A type-safe register"
---

In C a register field is a `#define` mask and shift, and a mistake in either silently enables the wrong pin. Make the
field a type. In the file `reg.hpp` write:

```cpp
template <unsigned Offset, unsigned Width>
struct Field {
    static constexpr std::uint32_t mask = /* Width ones, shifted by Offset */;
    static constexpr std::uint32_t get(std::uint32_t reg);                       // the field's value
    static constexpr std::uint32_t set(std::uint32_t reg, std::uint32_t value);  // the new register value
};

enum class Mode : std::uint32_t { Input = 0, Output = 1, Alternate = 2, Analog = 3 };

template <unsigned Pin> using ModeField = Field<Pin * 2, 2>;   // GPIOx_MODER: 2 bits per pin
template <unsigned Pin> constexpr std::uint32_t set_mode(std::uint32_t moder, Mode m);
template <unsigned Pin> constexpr Mode get_mode(std::uint32_t moder);
```

- `static_assert`: the field is not empty and fits into 32 bits (`Offset + Width <= 32`); in `set_mode`/`get_mode` —
  `Pin < 16`;
- `mask` for `Width == 32` is all ones (the shift `1u << 32` is undefined behaviour, and the compiler will not let it
  through);
- `set` **clears** the field's old bits and cuts `value` to the field's width;
- everything `constexpr`: the hidden program checks the fields with `static_assert`.

Then it runs the commands `mode PIN mode` and `get PIN` on a `MODER` register whose initial value is the first input
line.

```
0xA8000000
mode 5 output
mode 5 alternate
get 5
get 15
```

Answer:

```
MODER = 0xA8000400
MODER = 0xA8000800
pin 5: alternate
pin 15: alternate
```
