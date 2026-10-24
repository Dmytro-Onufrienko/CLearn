## Direction

Walk the list and turn each link to point at the previous node.

## Key idea

Three pointers: `prev` (the reversed part), `cur` (the current node), `next` (saved before `cur->next` changes).

## Near solution

`Node *prev = NULL; while (head) { Node *next = head->next; head->next = prev; prev = head; head = next; } return prev;`
