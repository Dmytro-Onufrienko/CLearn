## Напрям

Дві окремі частини: сумісність (умовний код за `__STDC_VERSION__`, як у задачі «Одна бібліотека — усі стандарти») і сам буфер — масив `RING_CAP` елементів, індекс найстарішого і кількість.

## Ключова ідея

Для степеня двійки `(i + 1) & (RING_CAP - 1)` замінює `% RING_CAP`, а перевірка `(RING_CAP & (RING_CAP - 1)) == 0` — саме те, що треба закріпити на етапі компіляції. `#ifndef RING_CAP` дає значення за замовчуванням.

## Майже рішення

`push`: `if (r->count == RING_CAP) return false; r->items[(r->head + r->count) & (RING_CAP - 1)] = v; r->count++;` `pop`: `if (!r->count) return false; *out = r->items[r->head]; r->head = (r->head + 1) & (RING_CAP - 1); r->count--;`
