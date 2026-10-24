## Direction

With indices within `0…7` an empty and a full queue look the same: `head == tail`. Free-running counters remove this problem: the difference `tail - head` is the count.

## Key idea

Each side reads its own counter `relaxed` (only it changes it) and the other's `acquire`; it publishes its own with `release` **after** writing or reading the data.

## Near solution

Push: `unsigned t = load(tail, relaxed), h = load(head, acquire); if (t - h == SPSC_CAPACITY) return false; q->data[t % SPSC_CAPACITY] = v; store(tail, t + 1, release);` — pop is symmetric.
