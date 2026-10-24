## Напрям

`constexpr int STEP = 512; constexpr int POINTS = 9;` і `static const int TABLE[POINTS] = { … };`.

## Ключова ідея

`raw` не перевищує 4095, тож `i = raw / STEP` не більше 7, і `TABLE[i + 1]` існує.

## Майже рішення

`int i = raw / STEP, d = raw - i * STEP; return TABLE[i] + (TABLE[i + 1] - TABLE[i]) * d / STEP;` і `static_assert(sizeof TABLE / sizeof TABLE[0] == POINTS);`.
