## Direction

`head` is where to take from, `tail` where to write, `count` how many there are. After each step the index moves to `(i + 1) % RING_CAPACITY`.

## Key idea

A full queue is `count == RING_CAPACITY`. A check with `>` lets one extra write through, and it overwrites the oldest element.

## Near solution

`if (r->count == RING_CAPACITY) return false; r->data[r->tail] = v; r->tail = (r->tail + 1) % RING_CAPACITY; r->count++; return true;`
