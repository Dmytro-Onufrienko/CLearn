#include <stdlib.h>

#include "minstack.h"

struct MinStack {
    int *values;
    int min;
    size_t size, cap;
};

MinStack *ms_create(void) {
    return calloc(1, sizeof(MinStack));
}

void ms_destroy(MinStack *s) {
    if (!s) return;
    free(s->values);
    free(s);
}

bool ms_push(MinStack *s, int v) {
    if (s->size == s->cap) {
        size_t cap = s->cap ? 2 * s->cap : 16;
        int *values = realloc(s->values, cap * sizeof *values);
        if (!values) return false;
        s->values = values;
        s->cap = cap;
    }
    if (s->size == 0 || v < s->min) s->min = v;
    s->values[s->size++] = v;
    return true;
}

int ms_pop(MinStack *s) {
    return s->values[--s->size];
}

int ms_min(const MinStack *s) {
    return s->min;
}
