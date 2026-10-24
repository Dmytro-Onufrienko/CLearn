## Напрям

`struct Sensor { char name[16]; int min, max, last; unsigned rejected; };` — поля видно лише в `sensor.c`.

## Ключова ідея

Зберігати вказівник `name` не можна: буфер того, хто викликав, зміниться. Скопіюй рядок у власний масив з обрізанням: `snprintf(s->name, sizeof s->name, "%s", name)`.

## Майже рішення

`calloc(1, sizeof *s)` обнуляє `last` і `rejected`; `sensor_destroy` — просто `free(s)` (`free(NULL)` безпечний).
