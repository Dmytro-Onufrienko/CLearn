---
title: "A buffer with moves"
---

A camera frame is a large buffer, and copying it between processing stages is expensive. Following `buffer.hpp` (do
not change it), write a memory owner class that **cannot be copied but can be moved**:

- the constructor — `size` bytes via `new unsigned char[size]()`, all zeros;
- the destructor — `delete[]`;
- the move constructor — takes the memory from `other` and leaves `other` empty (`nullptr`, size 0);
- the move assignment — first releases **its own** memory, then takes the other's; assignment to itself
  (`a = std::move(a)`) changes nothing;
- `size()` and `data()`.

A hidden program works with four variables `a`…`d` (`new X N`, `fill X V`, `move X Y` — that is `X = std::move(Y)`,
`show X`), and at the end counts how many buffers were not released.

```
new a 3
fill a 7
move b a
show a
show b
```

Answer:

```
a: empty
b: size 3 [7 7 7]
live buffers 0
```
