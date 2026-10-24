## Direction

Three levels: `expr` (+, −), `term` (*, /), `factor` (a number, parentheses, unary minus). Each is a function receiving a `Parser *` with the position in the string and an `error` field.

## Key idea

Left associativity is a **loop**, not recursion: `v = term(); while (+ or −) { rhs = term(); v = v ± rhs; }`. The recursion `term ± expr` computes `10 - (2 - 3)`.

## Near solution

After every call: `if (p->error) return 0;`. At the end of `evaluate`: skip spaces and check that the string has ended — otherwise `EXPR_SYNTAX`.
