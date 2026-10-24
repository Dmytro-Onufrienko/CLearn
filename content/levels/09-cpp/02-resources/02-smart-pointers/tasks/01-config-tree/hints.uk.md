## Напрям

Відрізай від шляху частину до крапки: `auto dot = path.find('.'); auto part = path.substr(0, dot);` — для `string_view` це не копіює рядок.

## Ключова ідея

Спершу шукай дитину з таким іменем серед `node->children` (`c->name == part` — `std::string` порівнюється зі `string_view`), і лише якщо її немає — створюй.

## Майже рішення

`node->children.push_back(std::make_unique<Node>()); next = node->children.back().get(); next->name = std::string(part);` — `get()` дає звичайний вказівник «користуюся, не володію».
