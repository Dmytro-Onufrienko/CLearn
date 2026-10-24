## Direction

Clocks for both ports: `RCC->AHBENR |= RCC_AHBENR_GPIOAEN | RCC_AHBENR_GPIOCEN;`.

## Key idea

The button is active low: pressed means `(GPIOC->IDR & GPIO_IDR_13) == 0`.

## Near solution

`for (;;) GPIOA->BSRR = (GPIOC->IDR & GPIO_IDR_13) ? GPIO_BSRR_BR_5 : GPIO_BSRR_BS_5;`
