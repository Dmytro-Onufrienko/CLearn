## Direction

Two counters: `static atomic_uint pending, total;`.

## Key idea

Incrementing is `atomic_fetch_add_explicit(&x, 1, memory_order_relaxed)`; a counter needs no ordering of other data.

## Near solution

`event_take` is `return atomic_exchange(&pending, 0);`: read and clear as one indivisible action.
