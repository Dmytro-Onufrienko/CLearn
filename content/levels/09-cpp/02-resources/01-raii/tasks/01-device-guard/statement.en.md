---
title: "A resource guard"
---

A device driver has a C interface: `dev_open(name)` returns a handle ≥ 0 or −1, `dev_close(handle)` closes it. Wrap it
in a class following `device.hpp` (do not change it):

```cpp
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
```

The constructor opens the device, the destructor closes it — but only if it did open (−1 must not be closed). `ok()`
says whether it opened.

A hidden program uses the devices in various scenarios: an ordinary one, a failed open (names starting with `bad`), an
early `return` (names containing `early`), two devices together (`pair`) — and prints every open and close.

```
use camera
use bad-imu
pair gps radio
```

Answer:

```
open camera -> 3
  using 3
  done
close 3
open bad-imu: failed
  skipped
open gps -> 4
open radio -> 5
  pair: ok
close 5
close 4
```
