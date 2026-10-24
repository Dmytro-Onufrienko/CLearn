#include <stddef.h>

#include "list.h"

Node *reverse(Node *head) {
    Node *prev = NULL, *first = head;
    while (head) {
        Node *next = head->next;
        head->next = prev;
        prev = head;
        head = next;
    }
    return first;
}
