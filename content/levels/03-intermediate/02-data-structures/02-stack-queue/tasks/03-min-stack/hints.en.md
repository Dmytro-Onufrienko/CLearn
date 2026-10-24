## Direction

A single "current minimum" variable will not do: after `pop` the previous minimum must come back.

## Key idea

Store next to each element the minimum at the moment it was added: `mins[i] = min(v, mins[i - 1])`. Then the minimum is always `mins[top - 1]`.

## Near solution

`struct MinStack { int *values, *mins; size_t size, cap; };` — both arrays grow by doubling with `realloc`.
