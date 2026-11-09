## Direction

First zero the whole table, then one pass over the log: `SensorStats *s = &out[r[i].sensor]`.

## Key idea

The minimum and maximum for a sensor's first record are that value itself. So when `s->count == 0`, assign
`min = max = value`, otherwise compare.

## Near solution

`for (k = 0; k < SENSORS; k++) out[k] = (SensorStats){0};` — then for each record: `if (s->count == 0 || v < s->min) s->min = v; if (s->count == 0 || v > s->max) s->max = v; s->sum += v; s->count++;`
