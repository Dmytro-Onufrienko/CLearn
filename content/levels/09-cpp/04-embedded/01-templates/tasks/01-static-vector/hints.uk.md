## Напрям

Адреса місця `i`: `reinterpret_cast<T *>(storage_) + i`. Заведи приватну функцію `slot(i)` — і `begin`, `end`, `operator[]` стануть однорядковими.

## Ключова ідея

`push_back`: `::new (static_cast<void *>(slot(size_))) T(value); ++size_;` — об'єкт народжується саме тут. `pop_back`: `--size_; std::destroy_at(slot(size_));` — і саме тут помирає.

## Майже рішення

`~StaticVector() { clear(); }` і `void clear() { while (size_ > 0) pop_back(); }` — один шлях знищення для всіх випадків.
