## Direction

A ring buffer with `head` and `count`: the free slot to write is `(head + count) % BQ_CAPACITY`.

## Key idea

Every change of state wakes whoever may wait for it: after `put` — `not_empty`, after `get` — `not_full`. A forgotten signal — a thread sleeps forever.

## Near solution

`pthread_mutex_lock(&q->lock); while (q->count == BQ_CAPACITY) pthread_cond_wait(&q->not_full, &q->lock); …; pthread_cond_signal(&q->not_empty); pthread_mutex_unlock(&q->lock);`
