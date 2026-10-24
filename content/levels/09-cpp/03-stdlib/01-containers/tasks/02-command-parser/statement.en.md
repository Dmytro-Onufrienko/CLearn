---
title: "Parsing commands"
---

Commands from the ground station are lines like `goto 120 -45 30`. Parse them **without copying**: every word is a
`std::string_view` inside the original line. The header `command.hpp` (do not change it):

```cpp
std::vector<std::string_view> split(std::string_view line);

struct Command {
    std::string_view verb;
    std::array<int, 3> args{};
    int argc = 0;
};

bool parse_command(std::string_view line, Command &out);
```

- `split` — the words separated by one **or more** spaces (spaces at the start and the end are possible too);
- `parse_command` — the first word is the verb, then up to 3 integer arguments (`std::from_chars` from `<charconv>`; the
  word has to be a number in full). An empty line, more than 3 arguments or a non-number — `false`.

A hidden program prints the words separated by `|`, the parse result, and checks that the words point inside the line.

```
goto 120 -45 30
  arm  
rtl now
```

Answer:

```
[goto|120|-45|30] -> goto(120, -45, 30)
[arm] -> arm()
[rtl|now] -> invalid
```
