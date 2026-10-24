## Direction

The constructor: `Device::Device(const char *name) : h_(dev_open(name)) {}`. The destructor is declared as `Device::~Device() { … }`.

## Key idea

The destructor always runs — for a device that failed to open too. So it checks `h_ >= 0`.

## Near solution

`Device::~Device() { if (h_ >= 0) dev_close(h_); }`, `bool Device::ok() const { return h_ >= 0; }`.
