#include "ring.hpp"

bool Ring::push(int v) {
    if (full()) return false;
    data_[(head_ + count_) % capacity] = v;
    ++count_;
    return true;
}

bool Ring::pop(int &out) {
    if (empty()) return false;
    out = data_[head_];
    head_ = (head_ + 1) % capacity;
    --count_;
    return true;
}

std::size_t Ring::size() const { return count_; }
bool Ring::empty() const { return count_ == 0; }
bool Ring::full() const { return count_ == capacity; }
