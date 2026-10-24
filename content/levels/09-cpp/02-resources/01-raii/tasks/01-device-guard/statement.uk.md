---
title: "Охоронець ресурсу"
---

Драйвер пристроїв має C-інтерфейс: `dev_open(name)` повертає дескриптор ≥ 0 або −1, `dev_close(handle)` закриває.
Обгорни його в клас за `device.hpp` (його не змінюй):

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

Конструктор відкриває пристрій, деструктор закриває — але лише якщо його вдалося відкрити (−1 закривати не можна).
`ok()` — чи відкрився.

Прихована програма користується пристроями в різних сценаріях: звичайний, невдале відкриття (імена на `bad`), ранній
`return` (імена з `early`), два пристрої разом (`pair`) — і друкує кожне відкриття й закриття.

```
use camera
use bad-imu
pair gps radio
```

Відповідь:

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
