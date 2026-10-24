## Direction

`std::exchange(other.data_, nullptr)` returns the old pointer and writes `nullptr` at the same time — ideal for a move.

## Key idea

In an assignment the target already owns something: without `delete[] data_` first that memory is lost. And if `this == &other`, the release would destroy the very data you meant to "take".

## Near solution

`if (this != &other) { delete[] data_; data_ = std::exchange(other.data_, nullptr); size_ = std::exchange(other.size_, 0); } return *this;`
