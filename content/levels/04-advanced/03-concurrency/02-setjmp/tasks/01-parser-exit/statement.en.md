---
title: "An emergency exit from a parser"
---

The header `expr.h` (do not change it):

```c
enum { EXPR_OK, EXPR_SYNTAX, EXPR_DIV_ZERO };

int evaluate(const char *s, long long *out);
```

Evaluate an expression of non-negative integers, `+ - * /`, parentheses, unary minus and spaces. The usual precedence;
operations of one level go **left to right** (`10 - 2 - 3` = 5); division drops the fraction. Values fit in
`long long`.

An error at any depth must end the parse **at once**: `EXPR_SYNTAX` for a syntax error (extra or missing characters,
an unclosed parenthesis), `EXPR_DIV_ZERO` for division by zero. On an error do not change `*out`.

No `setjmp` (WebAssembly does not have it, and MISRA bans it): pass the error up — for example, as a field in the
parser state structure that every level checks.

```
11
 10 - 2 - 3
```

Answer: `ok 5`. For `(1+2)*-3` — `ok -9`, for `7/0` — `error 2`, for `2+` — `error 1`.
