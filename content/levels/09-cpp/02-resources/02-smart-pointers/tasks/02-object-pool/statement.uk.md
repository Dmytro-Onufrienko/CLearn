---
title: "Пул об'єктів"
---

Трекер цілей на борту не має права користуватися купою, але цілі з'являються й зникають. Розв'язок — **пул**: чотири
наперед виділені слоти й список вільних. Оголошення — у `pool.hpp` (його не змінюй):

```cpp
class TrackPool {
public:
    static constexpr int capacity = 4;

    TrackPool();
    Track *acquire();          // a free slot, value-initialised, or nullptr; O(1)
    void release(Track *t);    // returns the slot; O(1)
    int in_use() const;

private:
    Track slots_[capacity];
    int next_[capacity];   // the free list: the index of the next free slot, -1 at the end
    int free_head_;        // the first free slot, -1 if none
    int in_use_;
};
```

- конструктор зв'язує всі слоти в список вільних: 0 → 1 → 2 → 3 → −1;
- `acquire` бере перший вільний слот, обнуляє його (`Track{}`) і повертає; немає вільних — `nullptr`;
- `release` повертає слот у початок списку (індекс слота — `t - slots_`).

Ніяких `new`, `std::vector` тощо — прихована програма рахує виділення в купі. Вона виконує `acquire ID` і `release ID`
і перевіряє, що слоти не видаються двічі.

```
acquire 1
acquire 2
release 1
acquire 3
```

Відповідь:

```
acquired 1 (in use 1)
acquired 2 (in use 2)
released 1 (in use 1)
acquired 3 (in use 2)
heap allocations 0
```
