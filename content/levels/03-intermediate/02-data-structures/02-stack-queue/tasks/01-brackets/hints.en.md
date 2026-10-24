## Direction

Counters per kind are not enough: `([)]` has the right counts but the wrong order.

## Key idea

A stack of open brackets: an opening one is `push`, a closing one must match the top, otherwise `false`. At the end the stack must be empty.

## Near solution

The stack is a `char` array of `strlen(s)` from `malloc` (do not forget `free`). For pairs: `const char *pairs = "()[]{}"`, or a `switch`.
