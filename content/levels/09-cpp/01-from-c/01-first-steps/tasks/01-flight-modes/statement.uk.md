---
title: "Режими польоту"
---

Польотний контролер має п'ять режимів (заголовок `modes.hpp`, його не змінюй):

```cpp
enum class Mode : std::uint8_t { Disarmed, Stabilize, Loiter, Rtl, Land };

std::string_view to_string(Mode m);
bool can_switch(Mode from, Mode to);
```

Напиши у `modes.cpp`:

- `to_string` — назва режиму малими літерами: `disarmed`, `stabilize`, `loiter`, `rtl`, `land`;
- `can_switch` — чи дозволено перемкнутися. Перемкнутися в той самий режим можна завжди. Інакше:
  - з `Disarmed` — лише в `Stabilize`;
  - зі `Stabilize` — у будь-який;
  - з `Loiter` — у будь-який, крім `Disarmed`;
  - з `Rtl` — лише в `Land` чи `Loiter`;
  - з `Land` — лише в `Disarmed`.

Прихована програма читає пари назв і друкує рішення (назви вона розпізнає через твій `to_string`).

```
stabilize loiter
land stabilize
```

Відповідь:

```
stabilize -> loiter: ok
land -> stabilize: refused
```
