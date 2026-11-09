## Direction

You need an 8-element array, a write index, a read index — and a way to tell "empty" from "full": in both
cases the indices may be equal.

## Key idea

Keep a separate `count`. Write: if `count == RB_SIZE` it is full; otherwise
`buf[head] = byte; head = (head + 1) % RB_SIZE; count++`. Reading is symmetric with `tail`.

## Near solution

`static int buf[RB_SIZE], head, tail, count;` — `rb_pop`: `if (count == 0) return -1; int b = buf[tail]; tail = (tail + 1) % RB_SIZE; count--; return b;`
