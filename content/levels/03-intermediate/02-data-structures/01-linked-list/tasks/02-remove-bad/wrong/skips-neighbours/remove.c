#include <stdlib.h>

#include "list.h"

Node *remove_negative(Node *head) {
    while (head && head->value < 0) {
        Node *dead = head;
        head = head->next;
        free(dead);
    }
    for (Node *p = head; p && p->next; p = p->next)
        if (p->next->value < 0) {
            Node *dead = p->next;
            p->next = dead->next;
            free(dead);
        }
    return head;
}
