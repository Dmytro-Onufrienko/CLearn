## Direction

A new rule in `SECTIONS` after `.text`: `.calib : { … } > FLASH`.

## Key idea

The symbols go inside the braces: `__calib_start = .;` before the contents and `__calib_end = .;` after.

## Near solution

`.calib : { . = ALIGN(4); __calib_start = .; KEEP(*(.calib)) __calib_end = .; } > FLASH` — without `KEEP` the linker throws the entries away as unused.
