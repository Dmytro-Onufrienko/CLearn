---
title: "Типобезпечний регістр"
---

У C поле регістра — це `#define`-маска й зсув, і помилка в одному з них мовчки вмикає не той вивід. Зроби поле типом. У
файлі `reg.hpp` напиши:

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

- `static_assert`: поле не порожнє й уміщується в 32 біти (`Offset + Width <= 32`); у `set_mode`/`get_mode` — `Pin < 16`;
- `mask` для `Width == 32` — усі одиниці (зсув `1u << 32` — невизначена поведінка, і компілятор її не пропустить);
- `set` **очищає** старі біти поля й обрізає `value` до ширини поля;
- усе `constexpr`: прихована програма перевіряє поля через `static_assert`.

Потім вона виконує команди `mode PIN режим` і `get PIN` над регістром `MODER`, початкове значення якого — перший рядок
вводу.

```
0xA8000000
mode 5 output
mode 5 alternate
get 5
get 15
```

Відповідь:

```
MODER = 0xA8000400
MODER = 0xA8000800
pin 5: alternate
pin 15: alternate
```
