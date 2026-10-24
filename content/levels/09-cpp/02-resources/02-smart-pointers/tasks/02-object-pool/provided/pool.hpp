#pragma once

struct Track {
    int id;
    float x, y;
};

class TrackPool {
public:
    static constexpr int capacity = 4;

    TrackPool();
    Track *acquire();          // a free slot, value-initialised, or nullptr; O(1)
    void release(Track *t);    // returns the slot; O(1)
    int in_use() const;

private:
    Track slots_[capacity];
    int next_[capacity];   // the free list: the index of the next free slot, -1 at the end
    int free_head_;        // the first free slot, -1 if none
    int in_use_;
};
