## Напрям

Іди по списку і розвертай кожен зв'язок на попередній вузол.

## Ключова ідея

Три вказівники: `prev` (вже розвернута частина), `cur` (поточний), `next` (збережений до зміни `cur->next`).

## Майже рішення

`Node *prev = NULL; while (head) { Node *next = head->next; head->next = prev; prev = head; head = next; } return prev;`
