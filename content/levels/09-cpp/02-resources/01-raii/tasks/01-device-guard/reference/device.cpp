#include "device.hpp"

Device::Device(const char *name) : h_(dev_open(name)) {}

Device::~Device() {
    if (h_ >= 0) dev_close(h_);
}

int Device::handle() const { return h_; }

bool Device::ok() const { return h_ >= 0; }
