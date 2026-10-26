## Direction

Two separate parts: compatibility (conditional code on `__STDC_VERSION__`, as in the task "One library — all standards") and the buffer itself — an array of `RING_CAP` elements, the index of the oldest and the count.

## Key idea

For a power of two, `(i + 1) & (RING_CAP - 1)` replaces `% RING_CAP`, and the check `(RING_CAP & (RING_CAP - 1)) == 0` is exactly what to pin at compile time. `#ifndef RING_CAP` gives the default value.

## Near solution

`push`: `if (r->count == RING_CAP) return false; r->items[(r->head + r->count) & (RING_CAP - 1)] = v; r->count++;` `pop`: `if (!r->count) return false; *out = r->items[r->head]; r->head = (r->head + 1) & (RING_CAP - 1); r->count--;`
