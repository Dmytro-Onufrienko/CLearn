## Напрям

Потрібні масив на 8 елементів, індекс запису, індекс читання — і спосіб відрізнити «порожньо» від
«повно»: в обох випадках індекси можуть збігатися.

## Ключова ідея

Тримай окремий лічильник `count`. Запис: якщо `count == RB_SIZE` — повний; інакше
`buf[head] = byte; head = (head + 1) % RB_SIZE; count++`. Читання — симетрично з `tail`.

## Майже рішення

`static int buf[RB_SIZE], head, tail, count;` — `rb_pop`: `if (count == 0) return -1; int b = buf[tail]; tail = (tail + 1) % RB_SIZE; count--; return b;`
