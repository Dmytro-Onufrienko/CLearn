## Direction

Cut the part up to the dot off the path: `auto dot = path.find('.'); auto part = path.substr(0, dot);` — for a `string_view` this does not copy the string.

## Key idea

First look for a child with that name among `node->children` (`c->name == part` — a `std::string` compares with a `string_view`), and only if there is none, create it.

## Near solution

`node->children.push_back(std::make_unique<Node>()); next = node->children.back().get(); next->name = std::string(part);` — `get()` gives a plain "I use, I do not own" pointer.
