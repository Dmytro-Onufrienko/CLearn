## Напрям

Тактування обох портів: `RCC->AHBENR |= RCC_AHBENR_GPIOAEN | RCC_AHBENR_GPIOCEN;`.

## Ключова ідея

Кнопка активна нулем: натиснута — `(GPIOC->IDR & GPIO_IDR_13) == 0`.

## Майже рішення

`for (;;) GPIOA->BSRR = (GPIOC->IDR & GPIO_IDR_13) ? GPIO_BSRR_BR_5 : GPIO_BSRR_BS_5;`
