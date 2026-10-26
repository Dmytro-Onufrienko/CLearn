## Direction

Start with the three include guard lines: `#ifndef`, `#define` and `#endif` at the very end. Everything else goes between them.

## Key idea

Without a guard the header's contents are pasted twice, and a type cannot be defined twice. `static inline` lets you keep the function body right in the header.

## Near solution

`#ifndef SENSOR_H` / `#define SENSOR_H` / `#define SENSOR_MAX 4095` / `typedef struct { int id; int value; } Reading;` / a function with `return r.value >= 0 && r.value <= SENSOR_MAX;` / `#endif`.
