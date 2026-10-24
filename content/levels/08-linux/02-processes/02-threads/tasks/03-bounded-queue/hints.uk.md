## Напрям

Кільцевий буфер з `head` і `count`: вільна комірка для запису — `(head + count) % BQ_CAPACITY`.

## Ключова ідея

Кожна зміна стану будить того, хто міг на неї чекати: після `put` — `not_empty`, після `get` — `not_full`. Забутий сигнал — потік спить вічно.

## Майже рішення

`pthread_mutex_lock(&q->lock); while (q->count == BQ_CAPACITY) pthread_cond_wait(&q->not_full, &q->lock); …; pthread_cond_signal(&q->not_empty); pthread_mutex_unlock(&q->lock);`
