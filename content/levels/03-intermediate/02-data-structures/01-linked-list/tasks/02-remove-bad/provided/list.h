#ifndef LIST_H
#define LIST_H

typedef struct Node {
    int value;
    struct Node *next;
} Node;

/* Removes and frees every node with a negative value; returns the new head. */
Node *remove_negative(Node *head);

#endif
