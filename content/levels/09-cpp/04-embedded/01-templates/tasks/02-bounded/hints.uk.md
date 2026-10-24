## Напрям

Одна приватна функція `static constexpr T clamp(long long v)` — і конструктор, і `+=`, і `-=` користуються нею.

## Ключова ідея

`v_ + d` для `uint8_t` з `d = 200` уже не поміститься: переведи `v_` у `long long`, додай, обмеж і лише потім поверни в `T`.

## Майже рішення

`constexpr Bounded &operator+=(long long d) { v_ = clamp(static_cast<long long>(v_) + d); return *this; }`
