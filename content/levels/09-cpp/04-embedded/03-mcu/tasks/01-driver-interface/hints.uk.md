## Напрям

Поле-посилання ініціалізується лише в списку ініціалізації: `AltitudeEstimator::AltitudeEstimator(Barometer &baro) : baro_(baro) {}`.

## Ключова ідея

`baro_.read_pa()` — віртуальний виклик: яка реалізація спрацює, вирішує об'єкт, а не оцінювач. Перевір результат (`if (!p) return std::nullopt;`), і лише потім — земля.

## Майже рішення

`if (!ground_pa_) ground_pa_ = *p; return 44330.0 * (1.0 - std::pow(*p / *ground_pa_, 1.0 / 5.255));`
