#pragma once
#include <cstddef>
#include <memory>
#include <new>

template <typename T, std::size_t N>
class StaticVector {
public:
    StaticVector() = default;
    ~StaticVector() { clear(); }
    StaticVector(const StaticVector &) = delete;
    StaticVector &operator=(const StaticVector &) = delete;

    bool push_back(const T &value) {
        if (size_ == N) return false;
        ::new (static_cast<void *>(slot(size_))) T(value);
        ++size_;
        return true;
    }

    void pop_back() {
        if (size_ == 0) return;
        --size_;
        std::destroy_at(slot(size_));
    }

    void clear() {
        while (size_ > 0) pop_back();
    }

    T &operator[](std::size_t i) { return *slot(i); }
    std::size_t size() const { return size_; }
    static constexpr std::size_t capacity() { return N; }
    T *begin() { return slot(0); }
    T *end() { return slot(size_); }

private:
    T *slot(std::size_t i) { return reinterpret_cast<T *>(storage_) + i; }

    alignas(T) unsigned char storage_[N * sizeof(T)];
    std::size_t size_ = 0;
};
