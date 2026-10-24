## Direction

A compound literal is `(Type){ initializers }`; its address can be taken: `&(Packet){ … }`.

## Key idea

Inside is the same designated initialization: `.type = 2, .id = id, .len = 1, .data = { value }`.

## Near solution

`send(&(Packet){ .type = 1, .id = id });` — `len` and `data` are not mentioned, so they are zeros.
