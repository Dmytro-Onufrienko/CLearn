## Напрям

`head` — звідки забирати, `tail` — куди писати, `count` — скільки є. Після кожного кроку індекс переходить на `(i + 1) % RING_CAPACITY`.

## Ключова ідея

Повна черга — `count == RING_CAPACITY`. Перевірка з `>` пропустить один зайвий запис, і він затре найстаріший елемент.

## Майже рішення

`if (r->count == RING_CAPACITY) return false; r->data[r->tail] = v; r->tail = (r->tail + 1) % RING_CAPACITY; r->count++; return true;`
