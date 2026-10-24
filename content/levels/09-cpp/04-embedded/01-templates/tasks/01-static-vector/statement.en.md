---
title: "A fixed-capacity vector"
---

`std::vector` lives on the heap, and `std::array` has a fixed number of elements. On board the middle ground is
needed: up to N elements, no heap. In the file `static_vector.hpp` write the template

```cpp
template <typename T, std::size_t N>
class StaticVector {
public:
    StaticVector() = default;
    ~StaticVector();                        // destroys the elements that exist
    StaticVector(const StaticVector &) = delete;
    StaticVector &operator=(const StaticVector &) = delete;

    bool push_back(const T &value);         // false if full
    void pop_back();                        // destroys the last element; nothing if empty
    void clear();                           // destroys all elements
    T &operator[](std::size_t i);
    std::size_t size() const;
    static constexpr std::size_t capacity();   // N
    T *begin();
    T *end();
};
```

The key point: objects exist **only** for the occupied places. The storage is a byte array
`alignas(T) unsigned char storage_[N * sizeof(T)]`; an element is built with placement `new` in `push_back` and
destroyed with `std::destroy_at` in `pop_back`, `clear` and the destructor. `T` may have no default constructor.

A hidden program checks a vector of `int` and a vector of objects that count how many of them are alive.

```
push 10
push 20
pop
show
```

Answer:

```
ints: sum 6, full at 3
push 10: ok (size 1, alive 1)
push 20: ok (size 2, alive 2)
pop (size 1, alive 1)
[10]
alive after scope 0
```
