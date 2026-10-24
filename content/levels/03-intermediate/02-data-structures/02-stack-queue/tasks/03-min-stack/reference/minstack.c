#include <stdlib.h>

#include "minstack.h"

struct MinStack {
    int *values, *mins;
    size_t size, cap;
};

MinStack *ms_create(void) {
    return calloc(1, sizeof(MinStack));
}

void ms_destroy(MinStack *s) {
    if (!s) return;
    free(s->values);
    free(s->mins);
    free(s);
}

static bool grow(MinStack *s) {
    size_t cap = s->cap ? 2 * s->cap : 16;
    int *values = realloc(s->values, cap * sizeof *values);
    if (!values) return false;
    s->values = values;
    int *mins = realloc(s->mins, cap * sizeof *mins);
    if (!mins) return false;
    s->mins = mins;
    s->cap = cap;
    return true;
}

bool ms_push(MinStack *s, int v) {
    if (s->size == s->cap && !grow(s)) return false;
    s->values[s->size] = v;
    s->mins[s->size] = s->size && s->mins[s->size - 1] < v ? s->mins[s->size - 1] : v;
    s->size++;
    return true;
}

int ms_pop(MinStack *s) {
    return s->values[--s->size];
}

int ms_min(const MinStack *s) {
    return s->mins[s->size - 1];
}
