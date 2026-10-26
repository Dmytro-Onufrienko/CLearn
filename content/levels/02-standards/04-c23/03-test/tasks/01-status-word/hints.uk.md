## Напрям

Кожне поле — маска і зсув: `(word & MODE) >> 4`. Спершу перевір усе, що робить слово недійсним, і лише потім пиши в `*out`.

## Ключова ідея

`constexpr uint16_t MODE = 0b0000'0000'1111'0000;` — маску видно прямо з таблиці бітів. Недійсне слово: `out == nullptr`, `word & RESERVED`, режим > 9, заряд > 100. Записати всі поля разом зручно складеним літералом `*out = (Status){ … };`.

## Майже рішення

`if (out == nullptr || (word & RESERVED)) return false; unsigned mode = (word & MODE) >> 4, battery = (word & BATTERY) >> 8; if (mode > 9 || battery > 100) return false; *out = (Status){ .armed = (word & ARMED) != 0, … }; return true;`
