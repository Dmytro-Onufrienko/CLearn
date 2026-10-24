## Напрям

Два лічильники: `static atomic_uint pending, total;`.

## Ключова ідея

Збільшення — `atomic_fetch_add_explicit(&x, 1, memory_order_relaxed)`; лічильнику не потрібне впорядкування інших даних.

## Майже рішення

`event_take` — `return atomic_exchange(&pending, 0);`: прочитати й обнулити — одна неподільна дія.
