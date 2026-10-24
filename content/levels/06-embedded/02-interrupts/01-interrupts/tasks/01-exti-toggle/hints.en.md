## Direction

A press makes PC13 fall from 1 to 0 — hence `FTSR`, not `RTSR`.

## Key idea

`EXTICR[3]` covers lines 12–15; the field of line 13 is `SYSCFG_EXTICR4_EXTI13`, the value for port C `SYSCFG_EXTICR4_EXTI13_PC`.

## Near solution

`void EXTI4_15_IRQHandler(void) { if (EXTI->PR & EXTI_PR_PR13) { EXTI->PR = EXTI_PR_PR13; GPIOA->ODR ^= GPIO_ODR_5; } }` and `for (;;) __WFI();` in `main`.
