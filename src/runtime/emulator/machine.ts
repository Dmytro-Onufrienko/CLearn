/**
 * The emulated STM32F072RB (Nucleo-F072RB layout, plan §3.3): the Cortex-M0 core, NVIC, SysTick and SCB of
 * `rp2040js` (its RP2040 class is reused for them; its own RP2040 peripherals stay unreachable) with STM32 memory
 * and peripheral models: RCC, FLASH interface, GPIOA–F, SYSCFG, EXTI, USART1–4, TIM1/2/3/6/7/14/15/16/17 (timer.ts),
 * SPI1/2, I2C1/2, DMA1, bxCAN, ADC (peripherals.ts). Registers and reset values follow
 * RM0091; what is simplified is listed in docs/emulator.md.
 *
 * Mistakes a real chip punishes silently are reported as faults that stop the program: an access to a peripheral
 * whose clock is off, an access to an address where nothing is mapped.
 */
import { RP2040 } from "rp2040js";
import { Adc, Can, Dma, I2c, I2cEeprom, Lm75, Spi, SpiEeprom, type CanFrame, type Host } from "./peripherals.ts";
import { Timer } from "./timer.ts";

export const FLASH_BASE = 0x0800_0000;
export const FLASH_SIZE = 128 * 1024;
export const SRAM_BASE = 0x2000_0000;
export const SRAM_SIZE = 16 * 1024;
export const HSI_HZ = 8_000_000;

/** NVIC lines of the STM32F072 (RM0091 table 37). */
export const IRQ = { EXTI0_1: 5, EXTI2_3: 6, EXTI4_15: 7, USART1: 27, USART2: 28, USART3_4: 29 } as const;
/** Pin events kept per run; a long PWM run stops recording there (`pinsTruncated`). */
export const MAX_PIN_EVENTS = 20_000;

/** Timer channel → pins with their alternate function number (RM0091 / datasheet AF tables, common pins). */
const TIMER_PINS: Record<string, [channel: number, pin: string, af: number][]> = {
  TIM1: [[0, "PA8", 2], [1, "PA9", 2], [2, "PA10", 2], [3, "PA11", 2]],
  TIM2: [[0, "PA0", 2], [0, "PA5", 2], [0, "PA15", 2], [1, "PA1", 2], [1, "PB3", 2], [2, "PA2", 2], [2, "PB10", 2], [3, "PA3", 2], [3, "PB11", 2]],
  TIM3: [[0, "PA6", 1], [0, "PB4", 1], [0, "PC6", 0], [1, "PA7", 1], [1, "PB5", 1], [1, "PC7", 0], [2, "PB0", 1], [2, "PC8", 0], [3, "PB1", 1], [3, "PC9", 0]],
  TIM14: [[0, "PA4", 4], [0, "PA7", 4], [0, "PB1", 0]],
  TIM15: [[0, "PA2", 0], [0, "PB14", 1], [1, "PA3", 0], [1, "PB15", 1]],
  TIM16: [[0, "PA6", 5], [0, "PB8", 2]],
  TIM17: [[0, "PA7", 5], [0, "PB9", 2]],
};

type Register32 = { read(offset: number): number; write(offset: number, value: number): void };
type Clocked = { name: string; enable: [register: "AHBENR" | "APB1ENR" | "APB2ENR", bit: number] | null; model: Register32 };

export type PinEvent = { cycle: number; pin: string; level: 0 | 1 };
/** Button B1 on PC13 (active low): pressed from `at` until `until`, in CPU cycles. */
export type ButtonPress = { at: number; until: number };

const PORTS = "ABCDEF";

export class Stm32F072 extends RP2040 {
  readonly memory = new Uint8Array(FLASH_SIZE);
  readonly ram = new Uint8Array(SRAM_SIZE);
  private imageView = new DataView(this.memory.buffer);
  private ramData = new DataView(this.ram.buffer);
  /** Set when the program does something the hardware would not survive; the run loop stops on it. */
  fault: string | null = null;
  hclk = HSI_HZ;
  readonly pins: PinEvent[] = [];
  pinsTruncated = false;
  readonly canFrames: CanFrame[] = [];
  adcInput: Record<number, number[]> = {};
  readonly timers: Timer[];
  readonly spiEeprom = new SpiEeprom();
  readonly sensor = new Lm75();
  readonly i2cEeprom = new I2cEeprom();
  private readonly spis: Spi[];
  private readonly i2cs: I2c[];
  private readonly dma1: Dma;
  private readonly can: Can;
  private readonly adc1: Adc;
  readonly uartOutput: Record<string, string> = {};
  /** UART bytes written by the program, all USARTs together (the output limit). */
  outputBytes = 0;
  private readonly rcc = new Map<number, number>([[0x00, 0x0000_0083], [0x14, 0x0000_0014], [0x24, 0x0C00_0000]]);
  private readonly flashAcr = { value: 0 };
  readonly ports = Array.from(PORTS, (port, i) => new Gpio(this, port, i));
  private readonly syscfg = new Map<number, number>();
  readonly exti = new Exti(this);
  /** SYSCFG->EXTICRx as the EXTI wiring sees it: internal routing, not a bus access, so no clock check. */
  exticr(pin: number): number {
    return this.syscfg.get(0x08 + 4 * (pin >> 2)) ?? 0;
  }
  readonly usarts: Usart[];
  private readonly map: [base: number, size: number, Clocked][];
  private stdin: Uint8Array = new Uint8Array();
  private stdinAt = 0;
  private buttonPresses: ButtonPress[] = [];

  constructor() {
    super();
    this.usarts = [
      new Usart(this, "USART1", IRQ.USART1),
      new Usart(this, "USART2", IRQ.USART2),
      new Usart(this, "USART3", IRQ.USART3_4),
      new Usart(this, "USART4", IRQ.USART3_4),
    ];
    const reg = (map: Map<number, number>): Register32 => ({ read: (o) => map.get(o) ?? 0, write: (o, v) => void map.set(o, v) });
    const host = this as unknown as Host;
    this.timers = [
      new Timer(this, "TIM1", 13, 14, 4),
      new Timer(this, "TIM2", 15, 15, 4, true),
      new Timer(this, "TIM3", 16, 16, 4),
      new Timer(this, "TIM6", 17, 17, 0),
      new Timer(this, "TIM7", 18, 18, 0),
      new Timer(this, "TIM14", 19, 19, 1),
      new Timer(this, "TIM15", 20, 20, 2),
      new Timer(this, "TIM16", 21, 21, 1),
      new Timer(this, "TIM17", 22, 22, 1),
    ];
    this.spis = [new Spi(host, "SPI1", 25, this.spiEeprom), new Spi(host, "SPI2", 26, null)];
    this.i2cs = [new I2c(host, "I2C1", 23, { 0x48: this.sensor, 0x50: this.i2cEeprom }), new I2c(host, "I2C2", 24, {})];
    this.dma1 = new Dma(host);
    this.can = new Can(host);
    this.adc1 = new Adc(host);
    const timer = (name: string) => this.timers.find((t) => t.name === name)!;
    const timerEntries: [number, string, "APB1ENR" | "APB2ENR", number][] = [
      [0x4001_2C00, "TIM1", "APB2ENR", 11], [0x4000_0000, "TIM2", "APB1ENR", 0], [0x4000_0400, "TIM3", "APB1ENR", 1], [0x4000_1000, "TIM6", "APB1ENR", 4],
      [0x4000_1400, "TIM7", "APB1ENR", 5], [0x4000_2000, "TIM14", "APB1ENR", 8], [0x4001_4000, "TIM15", "APB2ENR", 16], [0x4001_4400, "TIM16", "APB2ENR", 17], [0x4001_4800, "TIM17", "APB2ENR", 18],
    ];
    this.map = [
      ...timerEntries.map(([base, name, reg, bit]): [number, number, Clocked] => [base, 0x400, { name, enable: [reg, bit], model: timer(name) }]),
      [0x4001_3000, 0x400, { name: "SPI1", enable: ["APB2ENR", 12], model: this.spis[0]! }],
      [0x4000_3800, 0x400, { name: "SPI2", enable: ["APB1ENR", 14], model: this.spis[1]! }],
      [0x4000_5400, 0x400, { name: "I2C1", enable: ["APB1ENR", 21], model: this.i2cs[0]! }],
      [0x4000_5800, 0x400, { name: "I2C2", enable: ["APB1ENR", 22], model: this.i2cs[1]! }],
      [0x4002_0000, 0x400, { name: "DMA1", enable: ["AHBENR", 0], model: this.dma1 }],
      [0x4000_6400, 0x400, { name: "CAN", enable: ["APB1ENR", 25], model: this.can }],
      [0x4001_2400, 0x400, { name: "ADC", enable: ["APB2ENR", 9], model: this.adc1 }],
      [0x4002_1000, 0x400, { name: "RCC", enable: null, model: { read: (o) => this.rccRead(o), write: (o, v) => this.rccWrite(o, v) } }],
      [0x4002_2000, 0x400, { name: "FLASH", enable: null, model: { read: (o) => (o === 0 ? (this.flashAcr.value & 0x17) | ((this.flashAcr.value & 0x10) << 1) : 0), write: (o, v) => void (o === 0 && (this.flashAcr.value = v)) } }],
      ...this.ports.map((g, i): [number, number, Clocked] => [0x4800_0000 + i * 0x400, 0x400, { name: `GPIO${g.port}`, enable: ["AHBENR", 17 + i], model: g }]),
      [0x4001_0000, 0x400, { name: "SYSCFG", enable: ["APB2ENR", 0], model: reg(this.syscfg) }],
      [0x4001_0400, 0x400, { name: "EXTI", enable: null, model: this.exti }],
      [0x4001_3800, 0x400, { name: "USART1", enable: ["APB2ENR", 14], model: this.usarts[0]! }],
      [0x4000_4400, 0x400, { name: "USART2", enable: ["APB1ENR", 17], model: this.usarts[1]! }],
      [0x4000_4800, 0x400, { name: "USART3", enable: ["APB1ENR", 18], model: this.usarts[2]! }],
      [0x4000_4C00, 0x400, { name: "USART4", enable: ["APB1ENR", 19], model: this.usarts[3]! }],
    ];
    this.applyClockTree();
  }

  /** Program image (flash contents), USART2 input and button presses; then the core starts from the vector table. */
  start(flash: Uint8Array, stdin: Uint8Array, buttonPresses: ButtonPress[] = [], adcInput: Record<number, number[]> = {}) {
    this.adcInput = adcInput;
    this.memory.fill(0xff);
    this.memory.set(flash.subarray(0, FLASH_SIZE));
    this.stdin = stdin;
    this.buttonPresses = [...buttonPresses].sort((a, b) => a.at - b.at);
    this.core.reset(); // SP and PC from the vector table at address 0 (flash aliased at boot)
  }

  // --- the CPU bus -----------------------------------------------------------------------------------------------

  override readUint32(address: number): number {
    address >>>= 0;
    if (!this.map) return 0; // the RP2040 constructor resets the core before this class is set up
    if (address < FLASH_SIZE) return this.imageView.getUint32(address, true); // boot alias of flash
    if (address >= FLASH_BASE && address < FLASH_BASE + FLASH_SIZE) return this.imageView.getUint32(address - FLASH_BASE, true);
    if (address >= SRAM_BASE && address < SRAM_BASE + SRAM_SIZE) return this.ramData.getUint32(address - SRAM_BASE, true);
    if (address >>> 12 === 0xe000e) return super.readUint32(address); // NVIC, SysTick, SCB
    const target = this.peripheral(address, "read");
    return target ? target[0].model.read(target[1]) >>> 0 : 0;
  }

  override readUint16(address: number): number {
    const word = this.readUint32(address & ~3);
    return address & 2 ? word >>> 16 : word & 0xffff;
  }

  override readUint8(address: number): number {
    return (this.readUint32(address & ~3) >>> ((address & 3) * 8)) & 0xff;
  }

  override writeUint32(address: number, value: number): void {
    address >>>= 0;
    value >>>= 0;
    if (address >= SRAM_BASE && address < SRAM_BASE + SRAM_SIZE) return this.ramData.setUint32(address - SRAM_BASE, value, true);
    if (address >>> 12 === 0xe000e) return super.writeUint32(address, value);
    if (address < FLASH_SIZE || (address >= FLASH_BASE && address < FLASH_BASE + FLASH_SIZE)) return this.stop(`write to flash at 0x${address.toString(16)}: flash is read-only while the program runs`);
    const target = this.peripheral(address, "write");
    target?.[0].model.write(target[1], value);
  }

  override writeUint16(address: number, value: number): void {
    if (address >= SRAM_BASE && address < SRAM_BASE + SRAM_SIZE) return this.ramData.setUint16(address - SRAM_BASE, value, true);
    this.writeSubword(address, value & 0xffff, 0xffff, (address & 2) * 8);
  }

  override writeUint8(address: number, value: number): void {
    if (address >= SRAM_BASE && address < SRAM_BASE + SRAM_SIZE) return this.ramData.setUint8(address - SRAM_BASE, value);
    this.writeSubword(address, value & 0xff, 0xff, (address & 3) * 8);
  }

  /** Byte/halfword writes to a peripheral: the data register takes the value itself, other registers merge it. */
  private writeSubword(address: number, value: number, mask: number, shift: number) {
    const word = address & ~3;
    if (this.isDataRegister(word)) return this.writeUint32(word, value);
    this.writeUint32(word, (this.readUint32(word) & ~(mask << shift)) | (value << shift));
  }

  /** Data registers take a byte/halfword write as is (reading them for a merge would consume received data). */
  private isDataRegister(address: number) {
    return [0x4001_3828, 0x4000_4428, 0x4000_4828, 0x4000_4C28, 0x4001_300c, 0x4000_380c, 0x4000_5428, 0x4000_5828].includes(address);
  }

  private peripheral(address: number, access: "read" | "write"): [Clocked, number] | null {
    for (const [base, size, entry] of this.map) {
      if (address < base || address >= base + size) continue;
      if (entry.enable && !((this.rccRead(entry.enable[0] === "AHBENR" ? 0x14 : entry.enable[0] === "APB2ENR" ? 0x18 : 0x1c) >>> entry.enable[1]) & 1)) {
        this.stop(`${access} of ${entry.name} while its clock is off: enable it first (RCC->${entry.enable[0]}, bit ${entry.enable[1]})`);
        return null;
      }
      return [entry, address - base];
    }
    this.stop(`bus fault: ${access} at 0x${address.toString(16).padStart(8, "0")}, where nothing is mapped`);
    return null;
  }

  stop(message: string) {
    this.fault ??= message;
  }

  // --- RCC and the clock tree --------------------------------------------------------------------------------------

  private rccRead(offset: number): number {
    return this.rcc.get(offset) ?? 0;
  }

  private rccWrite(offset: number, value: number) {
    if (offset === 0x00) {
      // HSION/HSEON/PLLON: the oscillator is ready at once (bits HSIRDY 1, HSERDY 17, PLLRDY 25).
      value = (value & ~((1 << 1) | (1 << 17) | (1 << 25))) | ((value & 1) << 1) | (((value >>> 16) & 1) << 17) | (((value >>> 24) & 1) << 25);
    }
    if (offset === 0x04) value = (value & ~0xc) | ((value & 3) << 2); // SWS follows SW
    if (offset === 0x34) value = (value & ~2) | ((value & 1) << 1); // HSI48RDY follows HSI48ON
    this.rcc.set(offset, value >>> 0);
    if (offset === 0x04 || offset === 0x2c) this.applyClockTree();
  }

  /** SYSCLK from CFGR.SW (HSI 8 MHz, HSE 8 MHz from the ST-LINK, PLL, HSI48) and the AHB prescaler. */
  private applyClockTree() {
    const cfgr = this.rccRead(0x04);
    const prediv = (this.rccRead(0x2c) & 0xf) + 1;
    const pllSource = (cfgr >>> 15) & 3;
    const pllIn = pllSource === 0 ? HSI_HZ / 2 : pllSource === 3 ? 48_000_000 / prediv : HSI_HZ / prediv;
    const pll = pllIn * Math.min(((cfgr >>> 18) & 0xf) + 2, 16);
    const sysclk = [HSI_HZ, HSI_HZ, pll, 48_000_000][cfgr & 3]!;
    const hpre = (cfgr >>> 4) & 0xf;
    this.hclk = hpre < 8 ? sysclk : sysclk / [2, 4, 8, 16, 64, 128, 256, 512][hpre - 8]!;
    this.ppb.systickTimer.frequency = this.hclk;
    for (const t of this.timers ?? []) t.sync(this.core.cycles);
  }

  // --- inputs ------------------------------------------------------------------------------------------------------

  /** Next USART2 input byte (stdin), or null when there is none left. */
  nextInput(): number | null {
    return this.stdinAt < this.stdin.length ? this.stdin[this.stdinAt++]! : null;
  }

  hasInput() {
    return this.stdinAt < this.stdin.length;
  }

  /** External level of a pin: PC13 is the user button (pull-up, low while pressed); other pins float high. */
  externalLevel(port: number, pin: number): 0 | 1 {
    if (port !== 2 || pin !== 13) return 1;
    const now = this.core.cycles;
    return this.buttonPresses.some((p) => now >= p.at && now < p.until) ? 0 : 1;
  }

  /** Cycle of the next button edge after `cycle`, or Infinity. */
  nextButtonEdge(cycle: number): number {
    let next = Infinity;
    for (const p of this.buttonPresses) for (const at of [p.at, p.until]) if (at > cycle && at < next) next = at;
    return next;
  }

  /** Called by the run loop at a button edge: inputs change, EXTI may fire. */
  pinsChanged() {
    for (const g of this.ports) g.inputsChanged();
  }

  // --- scheduled events (button edges, timer interrupts) -------------------------------------------------------

  /** Cycle of the next event the run loop must stop at, or Infinity. */
  nextEvent(cycle: number): number {
    let next = this.nextButtonEdge(cycle);
    for (const t of this.timers) next = Math.min(next, t.nextEvent());
    return next;
  }

  /** Handles everything due at `cycle`. */
  processEvents(cycle: number) {
    this.pinsChanged();
    for (const t of this.timers) if (t.nextEvent() <= cycle) t.sync(cycle);
  }

  /** End of the run: bring timers up to date so the pin timeline is complete. */
  finish() {
    for (const t of this.timers) t.sync(this.core.cycles);
  }

  /** Set when a timer register changed; the run loop then asks for the next event again. */
  eventsDirty = false;
  eventsChanged() {
    this.eventsDirty = true;
  }

  recordPin(cycle: number, pin: string, level: 0 | 1) {
    if (this.pins.length >= MAX_PIN_EVENTS) this.pinsTruncated = true;
    else this.pins.push({ cycle, pin, level });
    if (pin === "PA4" && level === 1) this.spis[0]?.deselect(); // SPI chip select released
  }

  /** CPU cycles per timer clock: TIMxCLK = PCLK, ×2 when the APB prescaler divides (RM0091 §6.2). */
  cyclesPerTimerClock() {
    const ppre = (this.rccRead(0x04) >>> 8) & 7;
    return ppre < 4 ? 1 : [2, 4, 8, 16][ppre - 4]! / 2;
  }

  timerPin(timer: string, channel: number): string | null {
    for (const [ch, pin, af] of TIMER_PINS[timer] ?? []) {
      if (ch !== channel) continue;
      const port = this.ports[PORTS.indexOf(pin[1]!)]!;
      if (port.alternate(Number(pin.slice(2))) === af) return pin;
    }
    return null;
  }

  pinLevel(pin: string): 0 | 1 {
    return this.ports[PORTS.indexOf(pin[1]!)]!.outputLevel(Number(pin.slice(2)));
  }

  dmaRequest(channel: number) {
    this.dma1.request(channel);
  }

  /** DMA1 requests (default mapping): 1 ADC, 2 SPI1_RX, 3 SPI1_TX, 4 USART2_TX, 5 USART2_RX. */
  dmaKick(channel: number) {
    const active = [false, this.adc1.requestActive(), this.spis[0]!.requestActive(true), this.spis[0]!.requestActive(false), this.usarts[1]!.dmaActive(false), this.usarts[1]!.dmaActive(true)][channel];
    if (active) this.dma1.request(channel);
  }
}

/** GPIO port (RM0091 §8.4). Output changes are recorded on the pin timeline. */
class Gpio implements Register32 {
  private readonly regs = new Map<number, number>();
  private lastInput = 0xffff;
  private readonly mcu: Stm32F072;
  readonly port: string;
  private readonly index: number;
  constructor(mcu: Stm32F072, port: string, index: number) {
    this.mcu = mcu;
    this.port = port;
    this.index = index;
    if (port === "A") {
      this.regs.set(0x00, 0x2800_0000); // MODER: PA13/PA14 are SWD
      this.regs.set(0x08, 0x0C00_0000);
      this.regs.set(0x0c, 0x2400_0000);
    }
  }
  private mode(pin: number) {
    return ((this.regs.get(0x00) ?? 0) >>> (pin * 2)) & 3;
  }
  /** IDR: outputs read back their ODR level, inputs the external level. */
  private input(): number {
    const odr = this.regs.get(0x14) ?? 0;
    let idr = 0;
    for (let pin = 0; pin < 16; pin++) {
      const level = this.mode(pin) === 1 ? (odr >>> pin) & 1 : this.mcu.externalLevel(this.index, pin);
      idr |= level << pin;
    }
    return idr;
  }
  read(offset: number): number {
    if (offset === 0x10) return this.input();
    if (offset === 0x18 || offset === 0x28) return 0; // BSRR, BRR are write-only
    return this.regs.get(offset) ?? 0;
  }
  write(offset: number, value: number): void {
    if (offset === 0x10) return; // IDR is read-only
    if (offset === 0x18) return this.setOdr(((this.regs.get(0x14) ?? 0) | (value & 0xffff)) & ~(value >>> 16));
    if (offset === 0x28) return this.setOdr((this.regs.get(0x14) ?? 0) & ~(value & 0xffff));
    if (offset === 0x14) return this.setOdr(value & 0xffff);
    this.regs.set(offset, value >>> 0);
  }
  private setOdr(odr: number) {
    const before = this.regs.get(0x14) ?? 0;
    this.regs.set(0x14, odr);
    for (let pin = 0; pin < 16; pin++) {
      const bit = 1 << pin;
      if ((before ^ odr) & bit && this.mode(pin) === 1) this.mcu.recordPin(this.mcu.core.cycles, `P${this.port}${pin}`, odr & bit ? 1 : 0);
    }
  }
  /** Alternate function number of a pin in AF mode, or null. */
  alternate(pin: number): number | null {
    if (this.mode(pin) !== 2) return null;
    return ((this.regs.get(pin < 8 ? 0x20 : 0x24) ?? 0) >>> ((pin % 8) * 4)) & 0xf;
  }
  outputLevel(pin: number): 0 | 1 {
    return (((this.regs.get(0x14) ?? 0) >>> pin) & 1) as 0 | 1;
  }
  /** External inputs changed: report edges of input pins to EXTI. */
  inputsChanged() {
    const now = this.input();
    const changed = (now ^ this.lastInput) & 0xffff;
    this.lastInput = now;
    for (let pin = 0; pin < 16; pin++) if (changed & (1 << pin)) this.mcu.exti.edge(this.index, pin, ((now >>> pin) & 1) === 1);
  }
}

/** EXTI lines 0–15 from GPIO pins, port chosen in SYSCFG->EXTICR (RM0091 §11). */
class Exti implements Register32 {
  private regs = new Map<number, number>([[0x00, 0x0FF4_0000]]); // IMR reset: internal lines unmasked
  private readonly mcu: Stm32F072;
  constructor(mcu: Stm32F072) {
    this.mcu = mcu;
  }
  read(offset: number) {
    return this.regs.get(offset) ?? 0;
  }
  write(offset: number, value: number) {
    if (offset === 0x14) this.regs.set(0x14, (this.regs.get(0x14) ?? 0) & ~value); // PR: write 1 to clear
    else if (offset === 0x10) this.pend(value & ~(this.regs.get(0x10) ?? 0)); // SWIER
    else this.regs.set(offset, value >>> 0);
    this.update();
  }
  /** A GPIO edge on pin `pin` of port `port`. */
  edge(port: number, pin: number, rising: boolean) {
    const exticr = this.mcu.exticr(pin);
    if (this.mcu.fault || ((exticr >>> ((pin & 3) * 4)) & 0xf) !== port) return;
    const trigger = this.regs.get(rising ? 0x08 : 0x0c) ?? 0;
    if (trigger & (1 << pin)) this.pend(1 << pin);
    this.update();
  }
  private pend(lines: number) {
    this.regs.set(0x14, (this.regs.get(0x14) ?? 0) | (lines & (this.regs.get(0x00) ?? 0)));
  }
  private update() {
    const pending = (this.regs.get(0x14) ?? 0) & (this.regs.get(0x00) ?? 0);
    this.mcu.setInterrupt(IRQ.EXTI0_1, (pending & 0x3) !== 0);
    this.mcu.setInterrupt(IRQ.EXTI2_3, (pending & 0xc) !== 0);
    this.mcu.setInterrupt(IRQ.EXTI4_15, (pending & 0xfff0) !== 0);
  }
}

/**
 * USART (RM0091 §27): transmission is instant (TXE and TC always set), reception reads USART2's input (stdin) byte
 * by byte. Interrupts: TXE, TC, RXNE when enabled in CR1.
 */
class Usart implements Register32 {
  private regs = new Map<number, number>();
  private rdr: number | null = null;
  private readonly mcu: Stm32F072;
  private readonly name: string;
  private readonly irq: number;
  constructor(mcu: Stm32F072, name: string, irq: number) {
    this.mcu = mcu;
    this.name = name;
    this.irq = irq;
  }
  private isr() {
    if (this.rdr === null && this.name === "USART2" && this.enabled(1 << 2)) this.rdr = this.mcu.nextInput();
    const cr1 = this.regs.get(0x00) ?? 0;
    return (1 << 7) | (1 << 6) | (this.rdr !== null ? 1 << 5 : 0) | (cr1 & (1 << 3) ? 1 << 21 : 0) | (cr1 & (1 << 2) ? 1 << 22 : 0);
  }
  private enabled(bit: number) {
    const cr1 = this.regs.get(0x00) ?? 0;
    return (cr1 & 1) !== 0 && (cr1 & bit) !== 0;
  }
  read(offset: number) {
    if (offset === 0x1c) return this.isr();
    if (offset === 0x24) {
      this.isr();
      const value = this.rdr ?? 0;
      this.rdr = null;
      this.update();
      return value;
    }
    return this.regs.get(offset) ?? 0;
  }
  write(offset: number, value: number) {
    if (offset === 0x28) {
      if (!this.enabled(1 << 3)) return this.mcu.stop(`${this.name}->TDR written while the transmitter is off: set UE and TE in ${this.name}->CR1`);
      this.mcu.uartOutput[this.name] = (this.mcu.uartOutput[this.name] ?? "") + String.fromCharCode(value & 0xff);
      this.mcu.outputBytes++;
      this.update();
      return;
    }
    if (offset === 0x1c || offset === 0x24) return; // read-only
    this.regs.set(offset, value >>> 0);
    this.update();
    if (offset === 0x08 || offset === 0x00) this.serveDma();
  }
  /** USART2 DMA request lines: TX when DMAT (always ready), RX when DMAR and a byte is waiting. */
  dmaActive(rx: boolean) {
    const cr3 = this.regs.get(0x08) ?? 0;
    if (rx) return (cr3 & (1 << 6)) !== 0 && (this.isr() & (1 << 5)) !== 0;
    return (cr3 & (1 << 7)) !== 0 && this.enabled(1 << 3);
  }
  private serveDma() {
    if (this.name !== "USART2") return;
    if (this.dmaActive(false)) this.mcu.dmaRequest(4);
    for (let i = 0; i < 1 << 16 && this.dmaActive(true); i++) this.mcu.dmaRequest(5);
  }
  /** Interrupt line: TXEIE·TXE | TCIE·TC | RXNEIE·RXNE. */
  update() {
    const cr1 = this.regs.get(0x00) ?? 0;
    const isr = this.isr();
    const level = (cr1 & 1) !== 0 && (cr1 & isr & ((1 << 7) | (1 << 6) | (1 << 5))) !== 0;
    this.mcu.setInterrupt(this.irq, level);
  }
}
