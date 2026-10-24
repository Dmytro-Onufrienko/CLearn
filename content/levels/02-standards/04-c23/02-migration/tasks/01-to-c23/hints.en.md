## Direction

Build with C23 and read the errors: a home-made `typedef` for `bool` and a K&R-style function definition.

## Key idea

Take `bool` from `<stdbool.h>` only before C23: `#if __STDC_VERSION__ < 202311L`. Rewrite the definition with types in the parentheses.

## Near solution

Remove `typedef int bool;` and `#define true/false`, add a conditional `#include <stdbool.h>`, write `static bool in_range(int v, int lo, int hi)`.
