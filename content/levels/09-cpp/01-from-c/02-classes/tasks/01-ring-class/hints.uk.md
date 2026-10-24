## Напрям

Визначення поза класом: `bool Ring::push(int v) { … }`, `std::size_t Ring::size() const { … }` — `const` повторюється й тут.

## Ключова ідея

Вільна комірка для запису — `(head_ + count_) % capacity`, для читання — `head_`. Повний — коли `count_ == capacity`, рівно.

## Майже рішення

`if (full()) return false; data_[(head_ + count_) % capacity] = v; ++count_; return true;`
