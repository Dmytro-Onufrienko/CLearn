#include <stdlib.h>

#include "minstack.h"

struct MinStack {
    int dummy;   /* your fields */
};

MinStack *ms_create(void) {
    return calloc(1, sizeof(MinStack));
}

void ms_destroy(MinStack *s) {
    free(s);
}

bool ms_push(MinStack *s, int v) {
    return false;
}

int ms_pop(MinStack *s) {
    return 0;
}

int ms_min(const MinStack *s) {
    return 0;
}
