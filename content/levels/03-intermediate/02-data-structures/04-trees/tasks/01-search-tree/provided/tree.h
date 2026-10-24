#ifndef TREE_H
#define TREE_H

#include <stdbool.h>
#include <stddef.h>

typedef struct Tree Tree;

Tree *tree_new(void);
bool tree_insert(Tree *t, int key);          /* false if the key is already there or out of memory */
bool tree_contains(const Tree *t, int key);
size_t tree_height(const Tree *t);           /* in nodes: empty 0, one node 1 */
void tree_free(Tree *t);

#endif
