---
title: "A table in its own section"
---

Sensor modules register their calibrations with the `CALIB(...)` macro from `calib.h`: each entry goes into the
`.calib` section, and the program walks all entries from `__calib_start` to `__calib_end` — with no central list.

The linker script `link.ld` (in the editor, this board's script) knows nothing about `.calib` yet, and the program does
not link. Add a rule for the section:

- place it in **flash** (the data is constant);
- define the symbols `__calib_start` and `__calib_end` around its contents;
- protect the contents from `--gc-sections` (nobody references the entries by name).

Answer:

```
3 entries in flash, ids 6, offsets 33
```
