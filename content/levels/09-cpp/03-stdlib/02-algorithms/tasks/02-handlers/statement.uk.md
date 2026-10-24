---
title: "Обробники повідомлень"
---

Наземна станція реагує на повідомлення різних типів, і на один тип можуть підписатися кілька модулів. Напиши за
`dispatcher.hpp` (його не змінюй):

```cpp
class Dispatcher {
public:
    using Handler = std::function<void(std::string_view payload)>;

    void on(std::string_view type, Handler handler);
    int dispatch(std::string_view type, std::string_view payload) const;

private:
    std::vector<std::pair<std::string, Handler>> handlers_;
};
```

- `on` додає обробник для типу (тип копіюється в `std::string` — `string_view` може не пережити виклику);
- `dispatch` викликає **всі** обробники цього типу в порядку реєстрації й повертає їхню кількість.

Прихована програма реєструє лямбди: лічильник `heartbeat` (захоплення за посиланням), два обробники `gps` — друк і
лічильник фіксів усередині самої лямбди (`mutable`), і перевірку `battery` з порогом, захопленим за значенням.

```
heartbeat
gps 50.4501,30.5234
battery 15
mavlink ping
```

Відповідь:

```
heartbeat -> 1 handlers
  gps: 50.4501,30.5234
  gps fix #1
gps -> 2 handlers
  battery low: 15%
battery -> 1 handlers
mavlink -> 0 handlers
heartbeats 1
```
