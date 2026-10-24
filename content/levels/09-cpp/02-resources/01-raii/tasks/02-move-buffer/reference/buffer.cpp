#include "buffer.hpp"

#include <utility>

Buffer::Buffer(std::size_t size) : data_(new unsigned char[size]()), size_(size) {}

Buffer::~Buffer() { delete[] data_; }

Buffer::Buffer(Buffer &&other) noexcept : data_(std::exchange(other.data_, nullptr)), size_(std::exchange(other.size_, 0)) {}

Buffer &Buffer::operator=(Buffer &&other) noexcept {
    if (this != &other) {
        delete[] data_;
        data_ = std::exchange(other.data_, nullptr);
        size_ = std::exchange(other.size_, 0);
    }
    return *this;
}

std::size_t Buffer::size() const { return size_; }

unsigned char *Buffer::data() { return data_; }
