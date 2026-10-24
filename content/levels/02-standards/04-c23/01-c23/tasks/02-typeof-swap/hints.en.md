## Direction

The temporary needs the argument's type — `typeof(a)` gives it.

## Key idea

Wrap the body in `do { … } while (0)`: then `SWAP(u, v);` is one statement, and an `else` after it is valid.

## Near solution

`#define SWAP(a, b) do { typeof(a) swap_tmp_ = (a); (a) = (b); (b) = swap_tmp_; } while (0)`
