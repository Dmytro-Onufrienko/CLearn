#include <ctype.h>

#include "expr.h"

typedef struct {
    const char *s;
    int error;
} Parser;

static long long expr(Parser *p);

static void skip(Parser *p) {
    while (*p->s == ' ') p->s++;
}

static long long factor(Parser *p) {
    skip(p);
    if (*p->s == '(') {
        p->s++;
        long long v = expr(p);
        if (p->error) return 0;
        skip(p);
        if (*p->s != ')') {
            p->error = EXPR_SYNTAX;
            return 0;
        }
        p->s++;
        return v;
    }
    if (*p->s == '-') {
        p->s++;
        long long v = factor(p);
        return p->error ? 0 : -v;
    }
    if (!isdigit((unsigned char)*p->s)) {
        p->error = EXPR_SYNTAX;
        return 0;
    }
    long long v = 0;
    while (isdigit((unsigned char)*p->s)) v = v * 10 + (*p->s++ - '0');
    return v;
}

static long long term(Parser *p) {
    long long v = factor(p);
    for (;;) {
        if (p->error) return 0;
        skip(p);
        char op = *p->s;
        if (op != '*' && op != '/') return v;
        p->s++;
        long long r = factor(p);
        if (p->error) return 0;
        if (op == '*') {
            v *= r;
        } else if (r == 0) {
            p->error = EXPR_DIV_ZERO;
            return 0;
        } else {
            v /= r;
        }
    }
}

static long long expr(Parser *p) {
    long long v = term(p);
    for (;;) {
        if (p->error) return 0;
        skip(p);
        char op = *p->s;
        if (op != '+' && op != '-') return v;
        p->s++;
        long long r = term(p);
        if (p->error) return 0;
        v = op == '+' ? v + r : v - r;
    }
}

int evaluate(const char *s, long long *out) {
    Parser p = { s, EXPR_OK };
    long long v = expr(&p);
    if (!p.error) {
        skip(&p);
        if (*p.s != '\0') p.error = EXPR_SYNTAX;
    }
    if (!p.error) *out = v;
    return p.error;
}
