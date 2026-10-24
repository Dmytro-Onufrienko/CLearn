#include <stdlib.h>

#include "tree.h"

struct Tree {
    int dummy;   /* your fields */
};

Tree *tree_new(void) {
    return calloc(1, sizeof(Tree));
}

bool tree_insert(Tree *t, int key) {
    return false;
}

bool tree_contains(const Tree *t, int key) {
    return false;
}

size_t tree_height(const Tree *t) {
    return 0;
}

void tree_free(Tree *t) {
    free(t);
}
