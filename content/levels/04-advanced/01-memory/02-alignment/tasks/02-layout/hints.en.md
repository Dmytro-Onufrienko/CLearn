## Direction

Keep the current end `end` and the largest alignment `max_align`.

## Key idea

Rounding up to a power of two: `(x + a - 1) & ~(a - 1)`.

## Near solution

For each field: `offsets[i] = round_up(end, f[i].align); end = offsets[i] + f[i].size;`. At the end, `round_up(end, max_align)`; without this step an array of such structures would be misaligned.
