# STM32F072 emulator: what is exact, what is simplified

The emulator (`src/runtime/emulator/`) runs C compiled for Cortex-M0 on a model of the STM32F072RB as fitted to a
Nucleo-F072RB board. Lessons that use it say what differs on a real chip in a `<RealHardware>` note (FR-LES-4); this
page is the reference for those notes and for task authors.

Time is CPU cycles. Everything is deterministic: the same firmware and inputs give the same cycles, pin timeline and
output on every run, in every browser and in CI.

## Core and system

| Part | Exact | Simplified |
|---|---|---|
| Cortex-M0 core (`rp2040js`) | Thumb instruction set, cycle counts per instruction, exceptions and their stacking, `wfi` | the RP2040's core model is ARMv6-M as on the F072; no M0-specific errata |
| NVIC, SysTick, SCB | enable, pending, priorities, SysTick reload and interrupts at HCLK | SysTick `CLKSOURCE = 0` (HCLK/8) is not modelled: SysTick always counts HCLK |
| Memory | 128 KB flash at 0x08000000 (aliased at 0 for boot), 16 KB SRAM at 0x20000000; the board's startup code sets up picolibc's thread-local storage (`errno`, `strtok`) | flash is read-only at run time (writes stop the program); no option bytes, no system memory |
| Faults | an unmapped address, flash written at run time, a peripheral used while its RCC clock is off, `wfi` with no interrupt enabled at all (with an enabled interrupt but no events left in the run, the firmware idles until the cycle budget ends — the normal end of a firmware meant to run forever), an enabled interrupt without a handler, the stack running out of RAM: each stops the program with a message | a real chip may ignore or hang on these; the emulator reports them (teaching choice) |
| HardFault | the default `HardFault_Handler` stops the program | unaligned access is not checked by the core model |

## Clocks (RCC, FLASH)

Exact: HSI 8 MHz, HSE 8 MHz (from the ST-LINK on a Nucleo), PLL (sources HSI/2, HSI/PREDIV, HSE/PREDIV, HSI48/PREDIV;
multiplier ×2…×16), HSI48, SW/SWS, AHB and APB prescalers; SysTick and timers follow the result. Peripheral clock
enables (AHBENR, APB1ENR, APB2ENR) are checked on every access.

Simplified: oscillators and the PLL are ready at once; FLASH->ACR latency is accepted but adds no wait states; RCC
reset registers, clock security and LSE/LSI/RTC are not modelled.

## GPIO, EXTI, SYSCFG

Exact: MODER, OTYPER, OSPEEDR, PUPDR, IDR, ODR, BSRR, BRR, AFRL/AFRH with reset values (PA13/PA14 in SWD mode); output
changes go to the pin timeline with their cycle. EXTI lines 0–15 with SYSCFG->EXTICR port selection, rising/falling
triggers, IMR, PR (write 1 to clear), SWIER, and the three NVIC lines (EXTI0_1, EXTI2_3, EXTI4_15).

Board: user button B1 on PC13 (pressed = low) driven by the run's `board.buttonPresses`; other input pins read high.

Simplified: no electrical model (open drain, speed, pull resistors only matter as register values); LCKR is a plain
register; EXTI lines above 15 (internal events) are not wired.

## USART1–4

Exact: CR1 UE/TE/RE/TXEIE/TCIE/RXNEIE, ISR TXE/TC/RXNE/TEACK/REACK, RDR/TDR, DMA requests (CR3 DMAT/DMAR, USART2 on
DMA1 channels 4/5), interrupts. USART2 is the console: `printf` output, `scanf` input (the run's stdin).

Simplified: transmission takes no time (TXE and TC are always set) and the baud rate is not used; reception delivers
the next stdin byte whenever RXNE is clear; no parity, framing or overrun errors; USART1/3/4 have no input.

## Timers (TIM1/2/3/6/7/14/15/16/17)

Exact: up-counting with PSC (buffered until the next update event or UG, as on the chip — writing PSC without UG
gives one short first period), ARR, CNT, one-pulse mode, update and capture/compare flags and interrupts, PWM mode 1
and 2 with polarity on the pins routed to the channel by GPIO alternate functions (common pins of each timer); the
timer clock follows the APB prescaler (×2 when it divides).

Simplified: no down/center-aligned counting, input capture, encoder mode, slave/master modes, dead time or break;
ARR preload (ARPE) is ignored (writes take effect at once); TIM1 is treated like a general-purpose timer (MOE not
required). The pin timeline keeps at most 20 000 events per run.

## SPI1/2 and the SPI EEPROM

Exact: master mode, SPE/MSTR checks, 8-bit frames through DR (byte access), RXNE/TXE, interrupts, DMA requests.
Board: a 256-byte 25xx-style EEPROM on SPI1 with chip select PA4 (commands READ 0x03, WRITE 0x02 with 16-byte
pages, WREN 0x06, WRDI 0x04, RDSR 0x05).

Simplified: transfers are instant; clock polarity/phase and baud rate are not used; slave mode, CRC and 16-bit frames
are not modelled.

## I2C1/2 and the board's I2C devices

Exact: the F0 master interface: CR2 SADD/RD_WRN/NBYTES/AUTOEND/START/STOP, ISR TXIS/RXNE/TC/STOPF/NACKF/BUSY,
ICR, interrupts; a missing device answers with NACK. Board on I2C1: LM75-style temperature sensor at 0x48 (register 0,
°C × 256 big-endian, value from the run's `board.temperature`, 23.5 °C by default) and a 256-byte 24C02 EEPROM at 0x50
(8-byte pages).

Simplified: TIMINGR is accepted but no bus timing; no slave mode, no RELOAD for more than 255 bytes, no clock stretching
or arbitration.

## DMA1

Exact: channels 1–7, CCR (EN, TCIE, HTIE, DIR, CIRC, PINC, MINC, PSIZE, MSIZE, MEM2MEM), CNDTR, CPAR, CMAR (they keep their programmed
values during a transfer, as on the chip), ISR/IFCR, the three NVIC lines; requests from ADC (ch1), SPI1 RX/TX (ch2/3), USART2 TX/RX (ch4/5).

Simplified: transfers are instant (memory-to-memory and memory-to-peripheral move every item at once; peripheral-to-
memory one item per request); priorities and the remapping in SYSCFG are not modelled; a circular ADC transfer in
continuous mode stops after 100 000 items.

## bxCAN

Exact: initialization mode (INRQ/INAK), the three transmit mailboxes, receive FIFOs 0/1 of three frames with overrun,
14 filter banks in 32-bit mask and list modes with FIFO assignment, standard and extended identifiers, RTR, DLC and
data, interrupts. Loopback (BTR.LBKM) receives the program's own frames; on the bus a simulated second node answers
every frame with the same data and id + 1. Frames sent and received are kept in the run's observations.

Simplified: no bit timing, error counters, bus-off or automatic retransmission; 16-bit filter scale is not modelled.

## ADC

Exact: calibration (ADCAL), enable (ADEN/ADRDY), channel selection (CHSELR) in ascending order, single and continuous
mode, EOC/EOS, DR, interrupts, DMA. Channel values come from the run's `board.adc` (12-bit, one value per conversion,
the last one repeats).

Simplified: conversions are instant; resolution, alignment, sampling time, the analog watchdog, temperature sensor
and VREFINT channels are not modelled.

## Not modelled

DAC, comparators, touch sensing, CEC, USB, RTC, watchdogs, CRC unit, low-power modes beyond `wfi`, option bytes and
flash programming.

## Validation

`src/runtime/emulator/*.test.ts` (CI) compile firmware with ST's CMSIS headers and LL drivers and check every model
above: register behaviour, interrupts, timing on the pin timeline, DMA, CAN filters, ADC sequences, and the faults.
ST's own example projects (STM32CubeF0) need HAL and board files not vendored here, so the suite uses programs
written for each peripheral instead.
