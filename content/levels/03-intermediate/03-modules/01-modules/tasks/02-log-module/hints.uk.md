## Напрям

`static char entries[LOG_CAPACITY][32]; static size_t count;` — повідомлення k зберігається в комірці `k % LOG_CAPACITY`.

## Ключова ідея

Найстаріше збережене — номер `count - LOG_CAPACITY` (або 0, якщо повідомлень менше). Друкуй від нього до `count - 1`, беручи комірку `i % LOG_CAPACITY`.

## Майже рішення

`size_t first = count > LOG_CAPACITY ? count - LOG_CAPACITY : 0; for (size_t i = first; i < count; i++) printf("#%zu %s\n", i + 1, entries[i % LOG_CAPACITY]);`
