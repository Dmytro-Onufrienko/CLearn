## Direction

The address of place `i`: `reinterpret_cast<T *>(storage_) + i`. Make a private `slot(i)` function — and `begin`, `end`, `operator[]` become one-liners.

## Key idea

`push_back`: `::new (static_cast<void *>(slot(size_))) T(value); ++size_;` — the object is born right here. `pop_back`: `--size_; std::destroy_at(slot(size_));` — and dies right here.

## Near solution

`~StaticVector() { clear(); }` and `void clear() { while (size_ > 0) pop_back(); }` — one path of destruction for every case.
