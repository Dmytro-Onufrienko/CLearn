## Напрям

Порівнюй голови і переносиш меншу в кінець результату.

## Ключова ідея

`Node *head = NULL, **tail = &head;` — `tail` вказує на місце, куди підвісити наступний вузол. Коли один список закінчився, решту іншого підвісь цілком.

## Майже рішення

`while (a && b) { Node **from = b->value < a->value ? &b : &a; *tail = *from; *from = (*from)->next; tail = &(*tail)->next; } *tail = a ? a : b; return head;`
