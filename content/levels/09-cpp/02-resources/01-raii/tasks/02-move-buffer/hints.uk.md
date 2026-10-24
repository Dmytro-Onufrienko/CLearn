## Напрям

`std::exchange(other.data_, nullptr)` повертає старий вказівник і водночас записує `nullptr` — ідеально для переміщення.

## Ключова ідея

У присвоєнні ціль уже чимось володіє: без `delete[] data_` спершу ця пам'ять загубиться. А якщо `this == &other`, звільнення знищило б дані, які ти саме збирався «забрати».

## Майже рішення

`if (this != &other) { delete[] data_; data_ = std::exchange(other.data_, nullptr); size_ = std::exchange(other.size_, 0); } return *this;`
