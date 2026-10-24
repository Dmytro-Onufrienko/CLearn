## Direction

`struct Sensor { char name[16]; int min, max, last; unsigned rejected; };` — the fields are visible only in `sensor.c`.

## Key idea

Storing the `name` pointer will not do: the caller's buffer will change. Copy the string into your own array with truncation: `snprintf(s->name, sizeof s->name, "%s", name)`.

## Near solution

`calloc(1, sizeof *s)` zeroes `last` and `rejected`; `sensor_destroy` is just `free(s)` (`free(NULL)` is safe).
