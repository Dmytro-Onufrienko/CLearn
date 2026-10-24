## Напрям

Конструктор: `Device::Device(const char *name) : h_(dev_open(name)) {}`. Деструктор оголошується як `Device::~Device() { … }`.

## Ключова ідея

Деструктор викликається завжди — і для невдало відкритого пристрою теж. Тому в ньому перевірка `h_ >= 0`.

## Майже рішення

`Device::~Device() { if (h_ >= 0) dev_close(h_); }`, `bool Device::ok() const { return h_ >= 0; }`.
