---
title: "A configuration tree"
---

A drone's parameters are a tree: `nav.gps.rate`, `nav.mode`, `radio.power`. The nodes are in `config.hpp` (do not
change it): each owns its children through `std::unique_ptr`, so the tree releases itself, without a single `delete`.

```cpp
struct Node {
    std::string name;
    std::string value;
    std::vector<std::unique_ptr<Node>> children;   // in the order they were created
};

void set(Node &root, std::string_view path, std::string_view value);
const Node *find(const Node &root, std::string_view path);
```

- `set` follows the dotted path from the root; it creates missing nodes (`std::make_unique<Node>()`, new children go
  at the end) and reuses existing ones; it sets the value on the last node;
- `find` returns the node at the path or `nullptr`.

A hidden program runs `set path value`, `get path` and `dump` (the tree with indentation).

```
set nav.gps.rate 10
set nav.mode loiter
get nav.gps.rate
dump
```

Answer:

```
nav.gps.rate = 10
nav
  gps
    rate = 10
  mode = loiter
```
