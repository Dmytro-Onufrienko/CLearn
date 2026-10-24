## Direction

8 MHz / (PSC + 1) = 1 MHz → `PSC = 7`; 2 ms at 1 MHz is 2000 counts → `ARR = 1999`.

## Key idea

`EGR = UG` loads PSC but also sets `UIF` — clear `SR` before enabling the interrupt, otherwise the first one fires at once.

## Near solution

`void TIM6_DAC_IRQHandler(void) { TIM6->SR = ~TIM_SR_UIF; GPIOA->ODR ^= GPIO_ODR_5; }`
