/**
 * Board support of the emulated Nucleo-F072RB (plan §3.3): startup code with the STM32F072 vector table, `printf`
 * on USART2 (PA2/PA3, 115200 baud at 8 MHz, set up before main), `SystemInit`, `_exit`, and the linker script.
 * A task or lesson that teaches startup code or linking supplies its own `startup.c` / `link.ld` instead.
 *
 * Breakpoint codes read by the run loop (run.ts): 0 = exit (r0 = status), BKPT_HARDFAULT, BKPT_UNHANDLED (an
 * enabled interrupt without a handler; the vector number is in IPSR).
 */
export const BKPT_HARDFAULT = 253;
export const BKPT_UNHANDLED = 254;

const IRQ_HANDLERS = [
  "WWDG", "PVD_VDDIO2", "RTC", "FLASH", "RCC_CRS", "EXTI0_1", "EXTI2_3", "EXTI4_15", "TSC", "DMA1_Channel1", "DMA1_Channel2_3",
  "DMA1_Channel4_5_6_7", "ADC1_COMP", "TIM1_BRK_UP_TRG_COM", "TIM1_CC", "TIM2", "TIM3", "TIM6_DAC", "TIM7", "TIM14", "TIM15", "TIM16",
  "TIM17", "I2C1", "I2C2", "SPI1", "SPI2", "USART1", "USART2", "USART3_4", "CEC_CAN", "USB",
].map((name) => `${name}_IRQHandler`);
const SYSTEM_HANDLERS = ["NMI_Handler", "HardFault_Handler", "SVC_Handler", "PendSV_Handler", "SysTick_Handler"];

export const STARTUP_C = `/* Startup code of the emulated Nucleo-F072RB (CLearn). */
#include <stdint.h>
#include <stdio.h>
#include "stm32f0xx.h"

extern uint32_t __stack_top, __data_lma, __data_start, __data_end, __bss_start, __bss_end;
extern char __tls_base[];
void _set_tls(void *tls);
int main(void);
void Reset_Handler(void);

void Default_Handler(void) { __asm volatile("bkpt #${BKPT_UNHANDLED}"); for (;;) {} }
void HardFault_Handler(void) __attribute__((weak));
void HardFault_Handler(void) { __asm volatile("bkpt #${BKPT_HARDFAULT}"); for (;;) {} }
${[...SYSTEM_HANDLERS.filter((h) => h !== "HardFault_Handler"), ...IRQ_HANDLERS].map((h) => `void ${h}(void) __attribute__((weak, alias("Default_Handler")));`).join("\n")}

__attribute__((section(".isr_vector"), used))
const void *const g_pfnVectors[48] = {
  &__stack_top, (void *)Reset_Handler, (void *)NMI_Handler, (void *)HardFault_Handler,
  0, 0, 0, 0, 0, 0, 0, (void *)SVC_Handler, 0, 0, (void *)PendSV_Handler, (void *)SysTick_Handler,
  ${IRQ_HANDLERS.map((h) => `(void *)${h}`).join(", ")},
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

void Reset_Handler(void) {
  uint32_t *src = &__data_lma, *dst = &__data_start;
  while (dst < &__data_end) *dst++ = *src++;
  for (dst = &__bss_start; dst < &__bss_end;) *dst++ = 0;
  _set_tls(__tls_base); /* picolibc keeps errno, strtok's state and the like in thread-local storage */
  SystemInit();
  console_init();
  _exit(main());
}
`;

/**
 * STM32F072RB: 128 KB flash at 0x08000000, 16 KB SRAM at 0x20000000. Thread-local storage (.tdata/.tbss, picolibc's
 * errno and strtok) sits right after .data and before .bss, so the startup copy and zeroing cover it too.
 */
export const LINK_LD = `/* Memory layout of the STM32F072RB (CLearn). */
ENTRY(Reset_Handler)
MEMORY {
  FLASH (rx)  : ORIGIN = 0x08000000, LENGTH = 128K
  RAM   (rwx) : ORIGIN = 0x20000000, LENGTH = 16K
}
SECTIONS {
  .isr_vector : { KEEP(*(.isr_vector)) } > FLASH
  .text : { *(.text*) *(.rodata*) . = ALIGN(4); } > FLASH
  .ARM.exidx : { *(.ARM.exidx*) } > FLASH
  .data : { __data_start = .; *(.data*) *(.got .got.*) . = ALIGN(4); } > RAM AT > FLASH
  .tdata : { __tls_base = .; *(.tdata .tdata.*) . = ALIGN(4); __data_end = .; } > RAM AT > FLASH
  __data_lma = LOADADDR(.data);
  __arm32_tls_tcb_offset = 8;
  .tbss (NOLOAD) : { __bss_start = .; *(.tbss .tbss.*) . = ALIGN(4); } > RAM
  /* The linker may not advance past .tbss (thread-local zero data): reserve its room at the start of .bss. */
  .bss (NOLOAD) : { . += SIZEOF(.tbss); *(.bss*) *(COMMON) . = ALIGN(4); __bss_end = .; } > RAM
  __heap_start = .;
  __heap_end = ORIGIN(RAM) + LENGTH(RAM) - 2K;
  __stack_top = ORIGIN(RAM) + LENGTH(RAM);
}
`;
