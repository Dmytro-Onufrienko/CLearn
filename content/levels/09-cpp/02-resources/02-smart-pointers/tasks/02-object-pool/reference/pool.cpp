#include "pool.hpp"

TrackPool::TrackPool() : slots_{}, next_{}, free_head_(0), in_use_(0) {
    for (int i = 0; i < capacity; i++) next_[i] = i + 1 < capacity ? i + 1 : -1;
}

Track *TrackPool::acquire() {
    if (free_head_ < 0) return nullptr;
    int i = free_head_;
    free_head_ = next_[i];
    ++in_use_;
    slots_[i] = Track{};
    return &slots_[i];
}

void TrackPool::release(Track *t) {
    int i = static_cast<int>(t - slots_);
    next_[i] = free_head_;
    free_head_ = i;
    --in_use_;
}

int TrackPool::in_use() const { return in_use_; }
