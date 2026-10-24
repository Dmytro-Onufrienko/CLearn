#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

#include "list.h"

static Node *read_list(void) {
    int n;
    if (scanf("%d", &n) != 1) exit(1);
    Node *head = NULL, **tail = &head;
    for (int i = 0; i < n; i++) {
        Node *node = malloc(sizeof *node);
        if (!node || scanf("%d", &node->value) != 1) exit(1);
        node->next = NULL;
        *tail = node;
        tail = &node->next;
    }
    return head;
}

int main(void) {
    Node *a = read_list();
    Node *b = read_list();
    clearn_measure_begin();
    Node *result = merge(a, b);
    clearn_measure_end();
    if (!result) puts("empty");
    for (Node *p = result; p; p = p->next) printf(p->next ? "%d " : "%d\n", p->value);
    while (result) {
        Node *next = result->next;
        free(result);
        result = next;
    }
    return 0;
}
