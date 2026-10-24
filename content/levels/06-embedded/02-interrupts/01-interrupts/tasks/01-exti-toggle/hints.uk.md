## Напрям

Натискання дає на PC13 спад з 1 у 0 — тому `FTSR`, а не `RTSR`.

## Ключова ідея

`EXTICR[3]` відповідає лініям 12–15; поле лінії 13 — `SYSCFG_EXTICR4_EXTI13`, значення для порту C — `SYSCFG_EXTICR4_EXTI13_PC`.

## Майже рішення

`void EXTI4_15_IRQHandler(void) { if (EXTI->PR & EXTI_PR_PR13) { EXTI->PR = EXTI_PR_PR13; GPIOA->ODR ^= GPIO_ODR_5; } }` і `for (;;) __WFI();` у `main`.
