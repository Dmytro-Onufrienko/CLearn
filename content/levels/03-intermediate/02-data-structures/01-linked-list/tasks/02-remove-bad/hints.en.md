## Direction

Handling the head and the middle separately is the usual source of bugs. There is a way without it.

## Key idea

Keep `Node **link` — the address of the pointer to the current node. When removing, rewrite `*link` but do **not** move on: a new node took the removed one's place, and it must be checked too.

## Near solution

`Node **link = &head; while (*link) { if ((*link)->value < 0) { Node *d = *link; *link = d->next; free(d); } else link = &(*link)->next; } return head;`
