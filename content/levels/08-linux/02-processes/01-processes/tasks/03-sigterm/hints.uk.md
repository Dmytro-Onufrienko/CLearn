## Напрям

Без обробника дія `SIGTERM` за замовчуванням — завершити процес одразу, тож програма не дійде до збереження.

## Ключова ідея

У обробнику безпечно лише записати `volatile sig_atomic_t` прапорець; уся робота — в основному циклі після перевірки прапорця.

## Майже рішення

`struct sigaction sa; memset(&sa, 0, sizeof sa); sa.sa_handler = on_term; sigemptyset(&sa.sa_mask); sigaction(SIGTERM, &sa, NULL);`
