## Напрям

`on`: `handlers_.emplace_back(std::string(type), std::move(handler));` — `std::function` переміщується, а не копіюється.

## Ключова ідея

`dispatch` не зупиняється на першому збігу: пройди весь вектор і виклич кожен обробник з потрібним типом.

## Майже рішення

`for (const auto &[t, handler] : handlers_) if (t == type) { handler(payload); ++called; }` — `std::string` порівнюється з `string_view` напряму.
