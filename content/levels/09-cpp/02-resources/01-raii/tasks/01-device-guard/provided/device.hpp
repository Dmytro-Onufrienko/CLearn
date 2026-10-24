#pragma once

// The driver's C interface (provided by the system).
int dev_open(const char *name);   // a handle >= 0, or -1 if the device did not open
void dev_close(int handle);

class Device {
public:
    explicit Device(const char *name);   // opens the device
    ~Device();                           // closes it, if it was opened
    Device(const Device &) = delete;
    Device &operator=(const Device &) = delete;

    int handle() const;
    bool ok() const;

private:
    int h_;
};
