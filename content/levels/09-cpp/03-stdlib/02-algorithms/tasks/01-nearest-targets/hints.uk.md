## Напрям

Збери кандидатів у `std::vector<std::pair<long long, int>>` — пара «квадрат відстані, id».

## Ключова ідея

Пари порівнюються лексикографічно: спершу перший елемент, за рівності — другий. Тож `std::sort` без компаратора вже дає «за відстанню, потім за id».

## Майже рішення

`if (d2 <= max_range * max_range) candidates.emplace_back(d2, t.id);` потім `std::sort(candidates.begin(), candidates.end());` і перші `k` других елементів.
