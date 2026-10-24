#include <stdlib.h>

#include "tree.h"

struct node {
    int key;
    struct node *left, *right;
};

struct Tree {
    struct node *root;
};

Tree *tree_new(void) {
    return calloc(1, sizeof(Tree));
}

bool tree_insert(Tree *t, int key) {
    struct node **link = &t->root;
    while (*link) {
        if (key == (*link)->key) return false;
        link = key < (*link)->key ? &(*link)->left : &(*link)->right;
    }
    struct node *n = calloc(1, sizeof *n);
    if (!n) return false;
    n->key = key;
    *link = n;
    return true;
}

bool tree_contains(const Tree *t, int key) {
    const struct node *n = t->root;
    while (n && n->key != key) n = key < n->key ? n->left : n->right;
    return n != NULL;
}

static size_t height(const struct node *n) {
    if (!n || (!n->left && !n->right)) return 0;
    size_t l = height(n->left), r = height(n->right);
    return 1 + (l > r ? l : r);
}

size_t tree_height(const Tree *t) {
    return height(t->root);
}

static void destroy(struct node *n) {
    if (!n) return;
    destroy(n->left);
    destroy(n->right);
    free(n);
}

void tree_free(Tree *t) {
    if (!t) return;
    destroy(t->root);
    free(t);
}
