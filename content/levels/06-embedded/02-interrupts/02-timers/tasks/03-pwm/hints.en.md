## Direction

8 MHz / 1 kHz = 8000 cycles → `ARR = 7999`, `PSC = 0`.

## Key idea

PWM mode 1: the pin is high while `CNT < CCR1`. 25 % of 8000 is `CCR1 = 2000`.

## Near solution

`MODIFY_REG(GPIOA->AFR[0], GPIO_AFRL_AFSEL5, 2u << GPIO_AFRL_AFSEL5_Pos);` and `TIM2->CCMR1 = TIM_CCMR1_OC1M_2 | TIM_CCMR1_OC1M_1;`.
