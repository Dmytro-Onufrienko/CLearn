#include <stddef.h>

#include "list.h"

Node *merge(Node *a, Node *b) {
    Node *head = NULL, **tail = &head;
    while (a && b) {
        Node **from = b->value < a->value ? &b : &a;
        *tail = *from;
        *from = (*from)->next;
        tail = &(*tail)->next;
    }
    *tail = a ? a : b;
    return head;
}
