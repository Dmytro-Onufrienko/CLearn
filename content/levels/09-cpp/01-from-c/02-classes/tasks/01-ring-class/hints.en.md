## Direction

Definitions outside the class: `bool Ring::push(int v) { … }`, `std::size_t Ring::size() const { … }` — `const` is repeated here too.

## Key idea

The free slot to write is `(head_ + count_) % capacity`, to read — `head_`. Full is when `count_ == capacity`, exactly.

## Near solution

`if (full()) return false; data_[(head_ + count_) % capacity] = v; ++count_; return true;`
