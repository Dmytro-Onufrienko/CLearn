## Напрям

Тактування порту — завжди перший крок. Консоль цієї плати вже вмикає GPIOA, але прошивка не має на це покладатися: без `RCC_AHBENR_GPIOAEN` порт не відповідає.

## Ключова ідея

Поле MODER міняй маскою: `(GPIOA->MODER & ~GPIO_MODER_MODER5) | GPIO_MODER_MODER5_0`. Увімкнути — `GPIOA->BSRR = GPIO_BSRR_BS_5`, вимкнути — `GPIO_BSRR_BR_5`.

## Майже рішення

Затримка: `static void wait(void) { for (volatile int i = 0; i < 500; i++) {} }` — `volatile`, щоб компілятор не викинув цикл.
