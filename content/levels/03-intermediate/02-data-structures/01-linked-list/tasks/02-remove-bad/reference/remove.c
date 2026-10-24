#include <stdlib.h>

#include "list.h"

Node *remove_negative(Node *head) {
    Node **link = &head;
    while (*link) {
        if ((*link)->value < 0) {
            Node *dead = *link;
            *link = dead->next;
            free(dead);
        } else {
            link = &(*link)->next;
        }
    }
    return head;
}
