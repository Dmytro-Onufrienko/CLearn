## Напрям

Структура `Stats { int count; long first, last; }` і `std::map<std::string, Stats>`; читай `scanf("%ld %63s", …)` у буфер `char`.

## Ключова ідея

Перша поява — особливий випадок: `first` ставиться лише тоді, коли запис щойно створено. `try_emplace` повертає пару «ітератор, чи вставлено».

## Майже рішення

`auto [it, inserted] = by_type.try_emplace(name); if (inserted) it->second.first = t; it->second.count++; it->second.last = t;` Обхід: `for (const auto &[type, s] : by_type)`.
