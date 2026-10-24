---
title: "Обмежене значення"
---

Газ — від 0 до 100 %, крен — від −45° до 45°. Замість перевірок по всьому коду зроби тип, що **не може** вийти за
межі. У файлі `bounded.hpp` напиши шаблон

```cpp
template <std::integral T, T Lo, T Hi>
class Bounded {
public:
    constexpr Bounded(long long v = Lo);          // clamps v into [Lo, Hi]
    constexpr T value() const;
    static constexpr T min();                     // Lo
    static constexpr T max();                     // Hi
    constexpr Bounded &operator+=(long long d);   // clamps the result
    constexpr Bounded &operator-=(long long d);   // clamps the result
};
```

- `static_assert(Lo <= Hi)` у класі;
- зберігай **лише** значення типу `T` (прихована програма перевіряє `sizeof`);
- обчислюй суму в `long long` і лише потім обмежуй — інакше `uint8_t` переповниться й «загорнеться»;
- усе `constexpr`: прихована програма перевіряє обмеження ще під час компіляції.

Прихована програма керує `Bounded<std::uint8_t, 0, 100>` (газ, спочатку 0) і `Bounded<int, -45, 45>` (крен, спочатку −45)
командами `ім'я set|add|sub N`.

```
throttle add 30
throttle add 90
roll set 10
roll sub 100
```

Відповідь:

```
throttle 30
throttle 100
roll 10
roll -45
```
