## Напрям

Зібрати одну маску для всіх чотирьох полів MODER і одне нове значення — і змінити регістр одним `MODIFY_REG`.

## Ключова ідея

Маска — `GPIO_MODER_MODER5 | GPIO_MODER_MODER6 | GPIO_MODER_MODER7 | GPIO_MODER_MODER8`, значення — `GPIO_MODER_MODER5_0 | GPIO_MODER_MODER6_0 | GPIO_MODER_MODER7_1`.

## Майже рішення

Для PUPDR: `MODIFY_REG(GPIOA->PUPDR, GPIO_PUPDR_PUPDR8, GPIO_PUPDR_PUPDR8_0);`. Тактування GPIOA вже увімкнене консоллю, але `RCC->AHBENR |= RCC_AHBENR_GPIOAEN;` не завадить.
