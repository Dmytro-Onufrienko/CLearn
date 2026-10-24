## Direction

Compare the heads and move the smaller one to the end of the result.

## Key idea

`Node *head = NULL, **tail = &head;` — `tail` points at the place to hang the next node. When one list ends, hang the rest of the other one whole.

## Near solution

`while (a && b) { Node **from = b->value < a->value ? &b : &a; *tail = *from; *from = (*from)->next; tail = &(*tail)->next; } *tail = a ? a : b; return head;`
