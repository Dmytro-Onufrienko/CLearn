---
title: "Дерево конфігурації"
---

Параметри дрона — дерево: `nav.gps.rate`, `nav.mode`, `radio.power`. Вузли — у `config.hpp` (його не змінюй): кожен
володіє своїми дітьми через `std::unique_ptr`, тож дерево звільняється саме, без жодного `delete`.

```cpp
struct Node {
    std::string name;
    std::string value;
    std::vector<std::unique_ptr<Node>> children;   // in the order they were created
};

void set(Node &root, std::string_view path, std::string_view value);
const Node *find(const Node &root, std::string_view path);
```

- `set` йде шляхом через крапки від кореня; відсутні вузли створює (`std::make_unique<Node>()`, нові діти — в кінець),
  наявні використовує повторно; останньому вузлу ставить значення;
- `find` повертає вузол за шляхом або `nullptr`.

Прихована програма виконує `set шлях значення`, `get шлях` і `dump` (дерево з відступами).

```
set nav.gps.rate 10
set nav.mode loiter
get nav.gps.rate
dump
```

Відповідь:

```
nav.gps.rate = 10
nav
  gps
    rate = 10
  mode = loiter
```
