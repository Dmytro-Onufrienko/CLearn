## Direction

Build one mask for all four MODER fields and one new value — and change the register with one `MODIFY_REG`.

## Key idea

The mask is `GPIO_MODER_MODER5 | GPIO_MODER_MODER6 | GPIO_MODER_MODER7 | GPIO_MODER_MODER8`, the value `GPIO_MODER_MODER5_0 | GPIO_MODER_MODER6_0 | GPIO_MODER_MODER7_1`.

## Near solution

For PUPDR: `MODIFY_REG(GPIOA->PUPDR, GPIO_PUPDR_PUPDR8, GPIO_PUPDR_PUPDR8_0);`. The GPIOA clock is already on for the console, but `RCC->AHBENR |= RCC_AHBENR_GPIOAEN;` does no harm.
