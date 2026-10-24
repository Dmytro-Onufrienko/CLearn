## Direction

A structure `Stats { int count; long first, last; }` and `std::map<std::string, Stats>`; read with `scanf("%ld %63s", …)` into a `char` buffer.

## Key idea

The first occurrence is a special case: `first` is set only when the entry was just created. `try_emplace` returns a pair "iterator, whether inserted".

## Near solution

`auto [it, inserted] = by_type.try_emplace(name); if (inserted) it->second.first = t; it->second.count++; it->second.last = t;` Iteration: `for (const auto &[type, s] : by_type)`.
