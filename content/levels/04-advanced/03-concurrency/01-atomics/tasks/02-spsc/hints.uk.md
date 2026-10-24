## Напрям

З індексами в межах `0…7` порожня і повна черга мають однакову ознаку `head == tail`. Вільні лічильники цю проблему знімають: різниця `tail - head` — це кількість.

## Ключова ідея

Свій лічильник кожна сторона читає `relaxed` (його змінює лише вона), чужий — `acquire`; свій публікує `release` **після** запису чи читання даних.

## Майже рішення

Push: `unsigned t = load(tail, relaxed), h = load(head, acquire); if (t - h == SPSC_CAPACITY) return false; q->data[t % SPSC_CAPACITY] = v; store(tail, t + 1, release);` — pop симетрично.
