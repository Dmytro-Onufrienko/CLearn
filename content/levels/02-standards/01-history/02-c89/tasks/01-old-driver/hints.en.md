## Direction

The compiler has to know a function's type before its first call.

## Key idea

Add prototypes before `main`: `long read_sum(int n);` and `double average(long sum, int n);`. The K&R definitions may stay — or be rewritten with types in the parentheses.

## Near solution

The types in the prototype must match the definition: `long sum`, `int n`.
