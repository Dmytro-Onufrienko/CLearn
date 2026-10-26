## Напрям

Почни з трьох рядків include guard: `#ifndef`, `#define` і `#endif` в самому кінці. Усе інше — між ними.

## Ключова ідея

Без guard вміст заголовка вставляється двічі, а тип не можна визначати двічі. `static inline` дозволяє тримати тіло функції прямо в заголовку.

## Майже рішення

`#ifndef SENSOR_H` / `#define SENSOR_H` / `#define SENSOR_MAX 4095` / `typedef struct { int id; int value; } Reading;` / функція з `return r.value >= 0 && r.value <= SENSOR_MAX;` / `#endif`.
