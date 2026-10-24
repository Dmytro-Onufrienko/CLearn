#ifndef LIST_H
#define LIST_H

typedef struct Node {
    int value;
    struct Node *next;
} Node;

/* Reverses the list in place and returns the new head. */
Node *reverse(Node *head);

#endif
