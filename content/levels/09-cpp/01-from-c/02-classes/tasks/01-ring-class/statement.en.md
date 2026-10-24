---
title: "A ring buffer class"
---

The ring buffer from level 7, but now as a class: the data is closed, and nobody outside can break the invariant
`0 ≤ count_ ≤ capacity`. The declaration is in `ring.hpp` (do not change it):

```cpp
class Ring {
public:
    static constexpr std::size_t capacity = 8;

    bool push(int v);      // false if full
    bool pop(int &out);    // false if empty
    std::size_t size() const;
    bool empty() const;
    bool full() const;

private:
    int data_[capacity]{};
    std::size_t head_ = 0;
    std::size_t count_ = 0;
};
```

Define the methods in `ring.cpp`: `push` adds at the end, `pop` takes from the front (FIFO).

```
push 1
push 2
pop
size
```

Answer:

```
push 1: ok
push 2: ok
pop: 1
size 1
```
