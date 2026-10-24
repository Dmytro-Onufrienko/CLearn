#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

bool balanced(const char *s) {
    size_t n = strlen(s), top = 0;
    char *stack = malloc(n ? n : 1);
    if (!stack) return false;
    bool ok = true;
    for (; *s && ok; s++) {
        switch (*s) {
        case '(': stack[top++] = ')'; break;
        case '[': stack[top++] = ']'; break;
        case '{': stack[top++] = '}'; break;
        case ')': case ']': case '}':
            ok = top > 0 && stack[--top] == *s;
            break;
        default: break;
        }
    }
    ok = ok && top == 0;
    free(stack);
    return ok;
}
