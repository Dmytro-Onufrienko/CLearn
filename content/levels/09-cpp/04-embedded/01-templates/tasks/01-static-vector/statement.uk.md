---
title: "Фіксований вектор"
---

`std::vector` живе в купі, а `std::array` має сталу кількість елементів. На борту потрібне середнє: до N елементів, без
купи. Напиши у файлі `static_vector.hpp` шаблон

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

Головне: об'єкти існують **лише** для зайнятих місць. Сховище — масив байтів
`alignas(T) unsigned char storage_[N * sizeof(T)]`; елемент будується розміщувальним `new` при `push_back` і
знищується `std::destroy_at` при `pop_back`, `clear` і в деструкторі. `T` може не мати конструктора за замовчуванням.

Прихована програма перевіряє вектор `int` і вектор об'єктів, що рахують, скільки їх живе.

```
push 10
push 20
pop
show
```

Відповідь:

```
ints: sum 6, full at 3
push 10: ok (size 1, alive 1)
push 20: ok (size 2, alive 2)
pop (size 1, alive 1)
[10]
alive after scope 0
```
