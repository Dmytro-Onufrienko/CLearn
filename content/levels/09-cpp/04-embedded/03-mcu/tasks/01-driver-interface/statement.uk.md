---
title: "Драйвер з інтерфейсом"
---

Оцінювач висоти не повинен знати, який саме барометр стоїть на платі: BMP280, MS5611 чи заглушка в тестах. Інтерфейс
і клас — у `baro.hpp` (його не змінюй):

```cpp
class Barometer {
public:
    virtual ~Barometer() = default;
    virtual std::optional<double> read_pa() = 0;
};

class AltitudeEstimator {
public:
    explicit AltitudeEstimator(Barometer &baro);
    std::optional<double> update();

private:
    Barometer &baro_;
    std::optional<double> ground_pa_;
};
```

Напиши у `altitude.cpp`:

- конструктор зберігає посилання на барометр;
- `update` читає тиск **один раз**; невдале читання — `std::nullopt`;
- перше вдале читання — тиск на землі (`ground_pa_`); висота =
  `44330 * (1 - pow(p / ground, 1 / 5.255))` метрів.

Прихована програма підставляє барометр-заглушку, що віддає значення з вводу (`fail` — невдале читання), і друкує висоти
з одним знаком після коми.

```
101325 101200 fail 100900
```

Відповідь:

```
0.0 m
10.4 m
no data
35.4 m
readings 4
```
