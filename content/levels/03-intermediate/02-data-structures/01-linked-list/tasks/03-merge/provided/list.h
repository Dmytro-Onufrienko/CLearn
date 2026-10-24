#ifndef LIST_H
#define LIST_H

typedef struct Node {
    int value;
    struct Node *next;
} Node;

/* Merges two ascending lists from the same nodes; equal values from a first. */
Node *merge(Node *a, Node *b);

#endif
