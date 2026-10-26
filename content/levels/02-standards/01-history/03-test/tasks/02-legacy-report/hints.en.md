## Direction

There are two build errors: calls to functions the compiler knows nothing about yet, and the undefined name `__STDC_VERSION__`. The third bug is in the logic: `floor` for a negative sum.

## Key idea

Prototypes before `main` give the compiler the result types (`double` for the mean in particular). Wrap the standard line in `#ifdef __STDC_VERSION__ … #else … #endif`. `floor` needs division with a correction, as in the task "Dividing negatives".

## Near solution

Add `double mean(long sum, int n);` and the other prototypes, rewrite the definitions with types inside the parentheses; in `floor_div`: `q = a / b; if (a % b != 0 && (a < 0) != (b < 0)) q--;`.
