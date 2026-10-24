#include "pool.hpp"

TrackPool::TrackPool() : slots_{}, next_{}, free_head_(-1), in_use_(0) {}

Track *TrackPool::acquire() { return nullptr; }

void TrackPool::release(Track *t) {}

int TrackPool::in_use() const { return in_use_; }
