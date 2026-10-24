## Напрям

8 МГц / 1 кГц = 8000 тактів → `ARR = 7999`, `PSC = 0`.

## Ключова ідея

Режим ШІМ 1: вивід високий, поки `CNT < CCR1`. 25 % від 8000 — `CCR1 = 2000`.

## Майже рішення

`MODIFY_REG(GPIOA->AFR[0], GPIO_AFRL_AFSEL5, 2u << GPIO_AFRL_AFSEL5_Pos);` і `TIM2->CCMR1 = TIM_CCMR1_OC1M_2 | TIM_CCMR1_OC1M_1;`.
