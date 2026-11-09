## Direction

The distance between points is `sqrt(dx² + dy²)` from `<math.h>`.

## Key idea

Keep the previous point in a structure variable; after each segment `prev = cur;` — structures are copied by assignment.

## Near solution

`dx` goes up to 2·10⁶, and `dx * dx` up to 4·10¹² — `int` would overflow. Compute in `double`: `double dx = cur.x - prev.x;`.
