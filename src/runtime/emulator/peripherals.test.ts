// Timer, SPI, I2C, DMA, CAN and ADC models driven by firmware through CMSIS registers and ST's LL drivers.
import { afterAll, expect, test } from "vitest";
import type { Limits, RunRequest } from "../types";
import { createNodeEmulatorRuntime } from "./node";

const TIMEOUT = 300_000;
const LIMITS: Limits = { work: 20_000_000, memoryBytes: 1, outputBytes: 1 << 16, wallMs: 30_000 };
const runtime = createNodeEmulatorRuntime();
afterAll(() => runtime.dispose());

async function exec(main: string, request: Partial<RunRequest> = {}) {
  const compiled = await runtime.compile({ files: [{ path: "main.c", content: `#include <stdio.h>\n#include "stm32f0xx.h"\n${main}` }], language: "c", std: "c11", optimization: "Os" });
  if (!compiled.ok) throw new Error(compiled.log);
  const result = await runtime.run(compiled.artifact, { stdin: "", limits: LIMITS, ...request });
  if (result.fault) throw new Error(JSON.stringify(result.fault));
  return result;
}

test(
  "TIM3 PWM on PA6: 1 kHz at 25 % duty — the pin timeline shows 2000 cycles high, 6000 low",
  async () => {
    const result = await exec(`
int main(void) {
  RCC->AHBENR |= RCC_AHBENR_GPIOAEN;
  RCC->APB1ENR |= RCC_APB1ENR_TIM3EN;
  GPIOA->MODER = (GPIOA->MODER & ~GPIO_MODER_MODER6) | GPIO_MODER_MODER6_1; /* alternate function */
  GPIOA->AFR[0] |= 1u << (6 * 4);                                          /* AF1 = TIM3_CH1 */
  TIM3->PSC = 7;        /* 8 MHz / 8 = 1 MHz */
  TIM3->ARR = 999;      /* 1 kHz */
  TIM3->CCR1 = 250;     /* 25 % */
  TIM3->CCMR1 = 6u << TIM_CCMR1_OC1M_Pos; /* PWM mode 1 */
  TIM3->CCER = TIM_CCER_CC1E;
  TIM3->EGR = TIM_EGR_UG; /* load PSC now */
  TIM3->CR1 = TIM_CR1_CEN;
  for (volatile int i = 0; i < 6000; i++) {}
  return 0;
}`);
    const pa6 = result.observations!.pins.filter((p) => p.pin === "PA6");
    expect(pa6.length).toBeGreaterThan(6);
    const spans = pa6.slice(1).map((p, i) => [pa6[i]!.level, p.cycle - pa6[i]!.cycle]);
    expect(spans.slice(1, 5)).toEqual([[0, 6000], [1, 2000], [0, 6000], [1, 2000]].slice(spans[1]![0] === 0 ? 0 : 1, spans[1]![0] === 0 ? 4 : 5));
  },
  TIMEOUT,
);

test(
  "TIM6 update interrupt at 1 ms; a prescaler written without UG takes effect after the first update",
  async () => {
    const result = await exec(`
volatile unsigned updates;
void TIM6_DAC_IRQHandler(void) { TIM6->SR = 0; updates++; }
int main(void) {
  RCC->APB1ENR |= RCC_APB1ENR_TIM6EN;
  TIM6->PSC = 7999;  /* 1 kHz tick */
  TIM6->ARR = 9;     /* every 10 ms ... but PSC is only loaded at the first update */
  TIM6->DIER = TIM_DIER_UIE;
  NVIC_EnableIRQ(TIM6_DAC_IRQn);
  TIM6->CR1 = TIM_CR1_CEN;
  while (updates < 3) __WFI();
  printf("%u\\n", updates);
  return 0;
}`);
    expect(result.stdout).toBe("3\n");
    expect(result.observations!.interrupts[17]).toBe(3);
    // first update after 10 ticks at PSC 0 (10 cycles), then two of 10 × 8000 cycles
    expect(result.metrics!.cycles).toBeGreaterThan(160_000);
    expect(result.metrics!.cycles).toBeLessThan(165_000);
  },
  TIMEOUT,
);

test(
  "SPI1 EEPROM on the board (CS = PA4): write enable, write a byte, read it back",
  async () => {
    const result = await exec(`
static uint8_t xfer(uint8_t b) { *(volatile uint8_t *)&SPI1->DR = b; while (!(SPI1->SR & SPI_SR_RXNE)) {} return *(volatile uint8_t *)&SPI1->DR; }
static void select(int on) { GPIOA->BSRR = on ? GPIO_BSRR_BR_4 : GPIO_BSRR_BS_4; } /* CS is active low */
int main(void) {
  RCC->AHBENR |= RCC_AHBENR_GPIOAEN;
  RCC->APB2ENR |= RCC_APB2ENR_SPI1EN;
  GPIOA->MODER |= GPIO_MODER_MODER4_0; select(0);
  SPI1->CR1 = SPI_CR1_MSTR | SPI_CR1_SSM | SPI_CR1_SSI | SPI_CR1_SPE;
  SPI1->CR2 = SPI_CR2_FRXTH | (7u << SPI_CR2_DS_Pos);
  select(1); xfer(0x06); select(0);                          /* WREN */
  select(1); xfer(0x02); xfer(0x10); xfer(0x5A); select(0);  /* WRITE 0x5A at 0x10 */
  select(1); xfer(0x03); xfer(0x10); uint8_t v = xfer(0); select(0);
  printf("%02X\\n", v);
  return 0;
}`);
    expect(result.stdout).toBe("5A\n");
  },
  TIMEOUT,
);

test(
  "I2C1: LM75 temperature at 0x48 (board temperature from the run) and the 24C02 EEPROM at 0x50 through ST's LL",
  async () => {
    const result = await exec(
      `#include "stm32f0xx_ll_i2c.h"
static void start(uint8_t addr, int read, int n) {
  I2C1->CR2 = (addr << 1) | (read ? I2C_CR2_RD_WRN : 0) | ((uint32_t)n << I2C_CR2_NBYTES_Pos) | I2C_CR2_AUTOEND | I2C_CR2_START;
}
static void send(uint8_t b) { while (!LL_I2C_IsActiveFlag_TXIS(I2C1)) {} LL_I2C_TransmitData8(I2C1, b); }
static uint8_t receive(void) { while (!LL_I2C_IsActiveFlag_RXNE(I2C1)) {} return LL_I2C_ReceiveData8(I2C1); }
static void stop(void) { while (!LL_I2C_IsActiveFlag_STOP(I2C1)) {} LL_I2C_ClearFlag_STOP(I2C1); }
int main(void) {
  RCC->APB1ENR |= RCC_APB1ENR_I2C1EN;
  LL_I2C_Enable(I2C1);
  start(0x48, 0, 1); send(0); stop();
  start(0x48, 1, 2); int16_t raw = (int16_t)((receive() << 8) | receive()); stop();
  start(0x50, 0, 2); send(0x07); send(0x42); stop();
  start(0x50, 0, 1); send(0x07); stop();
  start(0x50, 1, 1); uint8_t back = receive(); stop();
  start(0x51, 0, 1); while (!LL_I2C_IsActiveFlag_NACK(I2C1)) {} LL_I2C_ClearFlag_NACK(I2C1);
  printf("%d.%02d %02X nack\\n", raw / 256, (raw % 256) * 100 / 256, back);
  return 0;
}`,
      { board: { temperature: 36.75 } },
    );
    expect(result.stdout).toBe("36.75 42 nack\n");
  },
  TIMEOUT,
);

test(
  "DMA1: memory-to-memory copy with a transfer-complete interrupt; USART2 transmit from memory",
  async () => {
    const result = await exec(`
static const uint32_t src[4] = { 1, 2, 3, 4 };
static uint32_t dst[4];
static const char msg[] = "dma says hi\\n";
volatile int done;
void DMA1_Channel1_IRQHandler(void) { DMA1->IFCR = DMA_IFCR_CTCIF1; done = 1; }
int main(void) {
  RCC->AHBENR |= RCC_AHBENR_DMA1EN;
  DMA1_Channel1->CPAR = (uint32_t)src; DMA1_Channel1->CMAR = (uint32_t)dst; DMA1_Channel1->CNDTR = 4;
  NVIC_EnableIRQ(DMA1_Channel1_IRQn);
  DMA1_Channel1->CCR = DMA_CCR_MEM2MEM | DMA_CCR_PINC | DMA_CCR_MINC | DMA_CCR_PSIZE_1 | DMA_CCR_MSIZE_1 | DMA_CCR_TCIE | DMA_CCR_EN;
  while (!done) {}
  printf("%lu %lu %lu %lu %d\\n", dst[0], dst[1], dst[2], dst[3], DMA1_Channel1->CMAR == (uint32_t)dst);
  DMA1_Channel4->CPAR = (uint32_t)&USART2->TDR; DMA1_Channel4->CMAR = (uint32_t)msg; DMA1_Channel4->CNDTR = sizeof msg - 1;
  DMA1_Channel4->CCR = DMA_CCR_DIR | DMA_CCR_MINC | DMA_CCR_EN;
  USART2->CR3 |= USART_CR3_DMAT;
  while (!(DMA1->ISR & DMA_ISR_TCIF4)) {}
  return 0;
}`);
    expect(result.stdout).toBe("1 2 3 4 1\ndma says hi\n"); // CMAR keeps its programmed value, as on the chip
  },
  TIMEOUT,
);

test(
  "bxCAN: loopback receives the frame through an accept-all filter; on the bus the second node answers with id + 1",
  async () => {
    const program = (loopback: boolean) => `
static void send(uint32_t id, uint8_t b0) {
  CAN->sTxMailBox[0].TIR = id << CAN_TI0R_STID_Pos; CAN->sTxMailBox[0].TDTR = 2;
  CAN->sTxMailBox[0].TDLR = b0 | (0x77u << 8); CAN->sTxMailBox[0].TIR |= CAN_TI0R_TXRQ;
}
int main(void) {
  RCC->APB1ENR |= RCC_APB1ENR_CANEN;
  CAN->MCR = CAN_MCR_INRQ; while (!(CAN->MSR & CAN_MSR_INAK)) {}
  CAN->BTR = ${loopback ? "CAN_BTR_LBKM | " : ""}5u;
  CAN->FMR |= CAN_FMR_FINIT; CAN->FS1R |= 1; CAN->sFilterRegister[0].FR1 = 0; CAN->sFilterRegister[0].FR2 = 0; CAN->FA1R |= 1; CAN->FMR &= ~CAN_FMR_FINIT;
  CAN->MCR &= ~CAN_MCR_INRQ; while (CAN->MSR & CAN_MSR_INAK) {}
  send(0x123, 0xAB);
  while (!(CAN->RF0R & CAN_RF0R_FMP0)) {}
  uint32_t id = CAN->sFIFOMailBox[0].RIR >> CAN_RI0R_STID_Pos, data = CAN->sFIFOMailBox[0].RDLR;
  CAN->RF0R |= CAN_RF0R_RFOM0;
  printf("%03lX %02lX %02lX %lu\\n", id, data & 0xff, (data >> 8) & 0xff, CAN->RF0R & CAN_RF0R_FMP0);
  return 0;
}`;
    expect((await exec(program(true))).stdout).toBe("123 AB 77 0\n");
    const bus = await exec(program(false));
    expect(bus.stdout).toBe("124 AB 77 0\n");
    expect(bus.observations!.can.map((f) => [f.direction, f.id])).toEqual([["tx", 0x123], ["rx", 0x124]]);
  },
  TIMEOUT,
);

test(
  "ADC: calibration, enable, conversions of channel 0 from the run's values; a DMA sequence of two channels",
  async () => {
    const result = await exec(
      `
static uint16_t buf[4];
static uint16_t convert(void) { ADC1->CR |= ADC_CR_ADSTART; while (!(ADC1->ISR & ADC_ISR_EOC)) {} return (uint16_t)ADC1->DR; }
int main(void) {
  RCC->APB2ENR |= RCC_APB2ENR_ADCEN;
  ADC1->CR |= ADC_CR_ADCAL; while (ADC1->CR & ADC_CR_ADCAL) {}
  ADC1->CR |= ADC_CR_ADEN; while (!(ADC1->ISR & ADC_ISR_ADRDY)) {}
  ADC1->CHSELR = ADC_CHSELR_CHSEL0;
  unsigned a = convert(), b = convert();
  RCC->AHBENR |= RCC_AHBENR_DMA1EN;
  DMA1_Channel1->CPAR = (uint32_t)&ADC1->DR; DMA1_Channel1->CMAR = (uint32_t)buf; DMA1_Channel1->CNDTR = 4;
  DMA1_Channel1->CCR = DMA_CCR_MINC | DMA_CCR_PSIZE_0 | DMA_CCR_MSIZE_0 | DMA_CCR_EN;
  ADC1->CHSELR = ADC_CHSELR_CHSEL0 | ADC_CHSELR_CHSEL1;
  ADC1->CFGR1 |= ADC_CFGR1_DMAEN | ADC_CFGR1_CONT;
  ADC1->CR |= ADC_CR_ADSTART;
  while (DMA1_Channel1->CNDTR) {}
  printf("%u %u | %u %u %u %u\\n", a, b, buf[0], buf[1], buf[2], buf[3]);
  return 0;
}`,
      { board: { adc: { 0: [100, 2000, 3000, 4095], 1: [7, 8] } } },
    );
    expect(result.stdout).toBe("100 2000 | 3000 7 4095 8\n");
  },
  TIMEOUT,
);
