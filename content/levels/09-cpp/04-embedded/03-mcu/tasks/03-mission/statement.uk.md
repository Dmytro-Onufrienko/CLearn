---
title: "Бортовий менеджер місії"
---

Підсумкова задача рівня. Менеджер місії на борту приймає текстові команди, тримає маршрут до 8 точок і стан польоту — і
все це **без купи**. Заголовки `result.hpp` і `mission.hpp` (їх не змінюй) описують `Result<T, E>`, типи й клас:

```cpp
struct Waypoint { std::int32_t lat, lon, alt; };
enum class State { Planning, Flying, Done, Returning };
enum class MissionError { UnknownCommand, BadArguments, WrongState, Full, BadIndex, Empty };
struct Status { State state; std::size_t current; std::size_t count; };

class Mission {
public:
    static constexpr std::size_t max_waypoints = 8;
    Result<Status, MissionError> execute(std::string_view line);

private:
    std::array<Waypoint, max_waypoints> route_{};
    std::size_t count_ = 0;
    std::size_t current_ = 0;
    State state_ = State::Planning;
};
```

Напиши `Mission::execute` у `mission.cpp`. Слова в рядку розділені одним чи кількома пробілами, числа — цілі
(`std::from_chars`). Перевірки — **у такому порядку**:

1. порожній рядок чи невідоме дієслово — `UnknownCommand`;
2. не та кількість аргументів чи аргумент не ціле число — `BadArguments`;
3. невідповідний стан — `WrongState`: `add`, `remove`, `clear`, `start` — лише в `Planning`; `next`, `abort` — лише у
   `Flying`; `status` — завжди;
4. сама команда:
   - `add LAT LON ALT` — точка в кінець маршруту; маршрут повний — `Full`;
   - `remove I` — прибрати точку `I`, решта зсувається; немає такої — `BadIndex`;
   - `clear` — очистити маршрут;
   - `start` — порожній маршрут — `Empty`; інакше стан `Flying`, поточна точка 0;
   - `next` — до наступної точки; після останньої — стан `Done`;
   - `abort` — стан `Returning`;
   - `status` — нічого не змінює.

Успіх — `Status` після команди; помилка — місія не змінюється. Жодних `std::vector`, `std::string`, `new`: прихована
програма рахує виділення в купі.

```
add 5045010 3052340 120
add 5045200 3052900 150
start
add 1 2 3
next
status
next
remove 0
```

Відповідь:

```
add 5045010 3052340 120: ok planning 0/1
add 5045200 3052900 150: ok planning 0/2
start: ok flying 0/2
add 1 2 3: error wrong-state
next: ok flying 1/2
status: ok flying 1/2
next: ok done 2/2
remove 0: error wrong-state
heap allocations 0
```
