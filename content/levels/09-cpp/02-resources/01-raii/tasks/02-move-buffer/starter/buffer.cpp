#include "buffer.hpp"

#include <utility>

Buffer::Buffer(std::size_t size) : data_(nullptr), size_(0) {}

Buffer::~Buffer() {}

Buffer::Buffer(Buffer &&other) noexcept : data_(nullptr), size_(0) {}

Buffer &Buffer::operator=(Buffer &&other) noexcept { return *this; }

std::size_t Buffer::size() const { return size_; }

unsigned char *Buffer::data() { return data_; }
