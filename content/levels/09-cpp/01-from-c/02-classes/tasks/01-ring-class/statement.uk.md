---
title: "Кільцевий буфер-клас"
---

Кільцевий буфер із рівня 7, але тепер як клас: дані закриті, і інваріант `0 ≤ count_ ≤ capacity` ніхто ззовні не
зламає. Оголошення — у `ring.hpp` (його не змінюй):

```cpp
class Ring {
public:
    static constexpr std::size_t capacity = 8;

    bool push(int v);      // false if full
    bool pop(int &out);    // false if empty
    std::size_t size() const;
    bool empty() const;
    bool full() const;

private:
    int data_[capacity]{};
    std::size_t head_ = 0;
    std::size_t count_ = 0;
};
```

Визнач методи у `ring.cpp`: `push` додає в кінець, `pop` забирає з початку (FIFO).

```
push 1
push 2
pop
size
```

Відповідь:

```
push 1: ok
push 2: ok
pop: 1
size 1
```
