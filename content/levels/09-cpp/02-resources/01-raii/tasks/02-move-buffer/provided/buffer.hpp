#pragma once
#include <cstddef>

class Buffer {
public:
    explicit Buffer(std::size_t size);   // size bytes from new[], all zero
    ~Buffer();
    Buffer(const Buffer &) = delete;
    Buffer &operator=(const Buffer &) = delete;
    Buffer(Buffer &&other) noexcept;
    Buffer &operator=(Buffer &&other) noexcept;

    std::size_t size() const;   // 0 after being moved from
    unsigned char *data();      // nullptr after being moved from

private:
    unsigned char *data_;
    std::size_t size_;
};
