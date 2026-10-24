---
title: "Message handlers"
---

A ground station reacts to messages of different types, and several modules may subscribe to one type. Following
`dispatcher.hpp` (do not change it), write:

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

- `on` adds a handler for a type (the type is copied into a `std::string` — a `string_view` may not outlive the call);
- `dispatch` calls **all** handlers of that type in the order they were registered and returns how many.

A hidden program registers lambdas: a `heartbeat` counter (captured by reference), two `gps` handlers — printing and a
fix counter inside the lambda itself (`mutable`), and a `battery` check with a threshold captured by value.

```
heartbeat
gps 50.4501,30.5234
battery 15
mavlink ping
```

Answer:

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
