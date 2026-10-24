/* Startup code of the emulated Nucleo-F072RB (CLearn). */
#include <stdint.h>
#include <stdio.h>
#include "stm32f0xx.h"

extern uint32_t __stack_top, __data_lma, __data_start, __data_end, __bss_start, __bss_end;
extern char __tls_base[];
void _set_tls(void *tls);
int main(void);
void Reset_Handler(void);

void Default_Handler(void) { __asm volatile("bkpt #254"); for (;;) {} }
void HardFault_Handler(void) __attribute__((weak));
void HardFault_Handler(void) { __asm volatile("bkpt #253"); for (;;) {} }
void NMI_Handler(void) __attribute__((weak, alias("Default_Handler")));
void SVC_Handler(void) __attribute__((weak, alias("Default_Handler")));
void PendSV_Handler(void) __attribute__((weak, alias("Default_Handler")));
void SysTick_Handler(void) __attribute__((weak, alias("Default_Handler")));
void WWDG_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void PVD_VDDIO2_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void RTC_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void FLASH_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void RCC_CRS_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void EXTI0_1_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void EXTI2_3_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void EXTI4_15_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void TSC_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void DMA1_Channel1_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void DMA1_Channel2_3_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void DMA1_Channel4_5_6_7_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void ADC1_COMP_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void TIM1_BRK_UP_TRG_COM_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void TIM1_CC_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void TIM2_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void TIM3_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void TIM6_DAC_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void TIM7_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void TIM14_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void TIM15_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void TIM16_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void TIM17_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void I2C1_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void I2C2_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void SPI1_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void SPI2_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void USART1_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void USART2_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void USART3_4_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void CEC_CAN_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void USB_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));

__attribute__((section(".isr_vector"), used))
const void *const g_pfnVectors[48] = {
  &__stack_top, (void *)Reset_Handler, (void *)NMI_Handler, (void *)HardFault_Handler,
  0, 0, 0, 0, 0, 0, 0, (void *)SVC_Handler, 0, 0, (void *)PendSV_Handler, (void *)SysTick_Handler,
  (void *)WWDG_IRQHandler, (void *)PVD_VDDIO2_IRQHandler, (void *)RTC_IRQHandler, (void *)FLASH_IRQHandler, (void *)RCC_CRS_IRQHandler, (void *)EXTI0_1_IRQHandler, (void *)EXTI2_3_IRQHandler, (void *)EXTI4_15_IRQHandler, (void *)TSC_IRQHandler, (void *)DMA1_Channel1_IRQHandler, (void *)DMA1_Channel2_3_IRQHandler, (void *)DMA1_Channel4_5_6_7_IRQHandler, (void *)ADC1_COMP_IRQHandler, (void *)TIM1_BRK_UP_TRG_COM_IRQHandler, (void *)TIM1_CC_IRQHandler, (void *)TIM2_IRQHandler, (void *)TIM3_IRQHandler, (void *)TIM6_DAC_IRQHandler, (void *)TIM7_IRQHandler, (void *)TIM14_IRQHandler, (void *)TIM15_IRQHandler, (void *)TIM16_IRQHandler, (void *)TIM17_IRQHandler, (void *)I2C1_IRQHandler, (void *)I2C2_IRQHandler, (void *)SPI1_IRQHandler, (void *)SPI2_IRQHandler, (void *)USART1_IRQHandler, (void *)USART2_IRQHandler, (void *)USART3_4_IRQHandler, (void *)CEC_CAN_IRQHandler, (void *)USB_IRQHandler,
};

uint32_t SystemCoreClock __attribute__((weak)) = 8000000;
void SystemInit(void) __attribute__((weak));
void SystemInit(void) {}
void SystemCoreClockUpdate(void) __attribute__((weak));
void SystemCoreClockUpdate(void) {}

/* printf / puts go to USART2 (the Nucleo's virtual COM port). */
static int uart_putc(char c, FILE *f) {
  (void)f;
  while (!(USART2->ISR & USART_ISR_TXE)) {}
  USART2->TDR = (uint8_t)c;
  return (uint8_t)c;
}
static int uart_getc(FILE *f) {
  (void)f;
  while (!(USART2->ISR & USART_ISR_RXNE)) {}
  return (int)(USART2->RDR & 0xff);
}
static FILE uart = FDEV_SETUP_STREAM(uart_putc, uart_getc, NULL, _FDEV_SETUP_RW);
FILE *const stdin = &uart;
FILE *const stdout = &uart;
FILE *const stderr = &uart;

static void console_init(void) {
  RCC->AHBENR |= RCC_AHBENR_GPIOAEN;
  RCC->APB1ENR |= RCC_APB1ENR_USART2EN;
  GPIOA->MODER = (GPIOA->MODER & ~(GPIO_MODER_MODER2 | GPIO_MODER_MODER3)) | GPIO_MODER_MODER2_1 | GPIO_MODER_MODER3_1;
  GPIOA->AFR[0] = (GPIOA->AFR[0] & ~0xff00u) | 0x1100u; /* AF1 = USART2 on PA2/PA3 */
  USART2->BRR = 8000000u / 115200u;
  USART2->CR1 = USART_CR1_TE | USART_CR1_RE | USART_CR1_UE;
}

void _exit(int status) {
  register int r0 __asm("r0") = status;
  __asm volatile("bkpt #0" : : "r"(r0));
  for (;;) {}
}

void init_memory(void);

void Reset_Handler(void) {
  /* RAM after power-up holds garbage: fill .data and .bss with it before the learner's code runs. */
  for (volatile uint32_t *p = &__data_start; p < &__bss_end; p++) *p = 0xA5A5A5A5u;
  init_memory();
  _set_tls(__tls_base); /* picolibc keeps errno, strtok's state and the like in thread-local storage */
  SystemInit();
  console_init();
  _exit(main());
}
