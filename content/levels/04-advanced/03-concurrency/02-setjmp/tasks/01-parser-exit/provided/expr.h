#ifndef EXPR_H
#define EXPR_H

enum { EXPR_OK, EXPR_SYNTAX, EXPR_DIV_ZERO };

/* Evaluates + - * / with parentheses and unary minus; *out is set only on EXPR_OK. */
int evaluate(const char *s, long long *out);

#endif
