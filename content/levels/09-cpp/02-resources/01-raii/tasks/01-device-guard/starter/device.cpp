#include "device.hpp"

Device::Device(const char *name) : h_(-1) {}

Device::~Device() {}

int Device::handle() const { return h_; }

bool Device::ok() const { return false; }
