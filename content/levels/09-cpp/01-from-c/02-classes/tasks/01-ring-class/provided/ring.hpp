#pragma once
#include <cstddef>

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
