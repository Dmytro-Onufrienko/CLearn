---
title: "An object pool"
---

An on-board target tracker may not use the heap, yet targets appear and disappear. The answer is a **pool**: four
preallocated slots and a free list. The declaration is in `pool.hpp` (do not change it):

```cpp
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
```

- the constructor links all slots into the free list: 0 → 1 → 2 → 3 → −1;
- `acquire` takes the first free slot, clears it (`Track{}`) and returns it; no free ones — `nullptr`;
- `release` puts the slot back at the head of the list (the slot index is `t - slots_`).

No `new`, `std::vector` and the like — the hidden program counts heap allocations. It runs `acquire ID` and
`release ID` and checks that slots are never handed out twice.

```
acquire 1
acquire 2
release 1
acquire 3
```

Answer:

```
acquired 1 (in use 1)
acquired 2 (in use 2)
released 1 (in use 1)
acquired 3 (in use 2)
heap allocations 0
```
