---
title: "Розбір команд"
---

Команди з наземної станції — рядки на кшталт `goto 120 -45 30`. Розбери їх **без копіювання**: усі слова —
`std::string_view` всередині початкового рядка. Заголовок `command.hpp` (його не змінюй):

```cpp
std::vector<std::string_view> split(std::string_view line);

struct Command {
    std::string_view verb;
    std::array<int, 3> args{};
    int argc = 0;
};

bool parse_command(std::string_view line, Command &out);
```

- `split` — слова, розділені одним **чи кількома** пробілами (пробіли на початку й у кінці теж можливі);
- `parse_command` — перше слово — дієслово, далі до 3 цілих аргументів (`std::from_chars` з `<charconv>`, слово має
  бути числом повністю). Порожній рядок, понад 3 аргументи чи не число — `false`.

Прихована програма друкує слова через `|`, результат розбору і перевіряє, що слова вказують усередину рядка.

```
goto 120 -45 30
  arm  
rtl now
```

Відповідь:

```
[goto|120|-45|30] -> goto(120, -45, 30)
[arm] -> arm()
[rtl|now] -> invalid
```
