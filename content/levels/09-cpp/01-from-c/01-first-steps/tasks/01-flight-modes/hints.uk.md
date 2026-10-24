## Напрям

`switch (m)` з `case Mode::Disarmed:` тощо. `std::string_view` створюється прямо з рядкового літерала: `return "loiter";`.

## Ключова ідея

Спершу `if (from == to) return true;`, далі `switch (from)` — по одній гілці на режим, у кожній — умова на `to`.

## Майже рішення

`case Mode::Loiter: return to != Mode::Disarmed;` `case Mode::Rtl: return to == Mode::Land || to == Mode::Loiter;`
