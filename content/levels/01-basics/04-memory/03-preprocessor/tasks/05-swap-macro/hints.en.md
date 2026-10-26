## Direction

A swap is three steps through a temporary variable. They must be wrapped so that together they form one statement.

## Key idea

`do { … } while (0)` is a block that runs exactly once and needs a `;` after it, so `if (…) SWAP_INT(x, y); else …` compiles. Give the temporary variable an unusual name.

## Near solution

`#define SWAP_INT(a, b) do { int swap_tmp_ = (a); (a) = (b); (b) = swap_tmp_; } while (0)` between the include guard lines.
