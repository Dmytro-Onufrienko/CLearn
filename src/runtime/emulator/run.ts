/**
 * Runs a firmware image on the emulated STM32F072 (machine.ts): loads the ELF, executes until `_exit` (bkpt 0),
 * a fault, the cycle budget (`limits.work`) or `wfi` with no interrupt enabled. stdout is USART2;
 * stdin feeds USART2's receiver. Deterministic: time is CPU cycles, never the host clock.
 */
import { BKPT_HARDFAULT, BKPT_UNHANDLED } from "./bsp.ts";
import { FLASH_BASE, FLASH_SIZE, SRAM_BASE, SRAM_SIZE, Stm32F072, type ButtonPress, type PinEvent } from "./machine.ts";
import type { CanFrame } from "./peripherals.ts";
import type { EmulatorMetrics, RunRequest, RunResult } from "../types.ts";

/**
 * What the judge checks in embedded tasks (G6-13): UART text per port, pin timeline, and how many times each
 * exception was entered, by CMSIS number (SysTick_IRQn = -1, USART2_IRQn = 28, ...).
 */
export type Observations = { uart: Record<string, string>; pins: PinEvent[]; pinsTruncated: boolean; interrupts: Record<number, number>; can: CanFrame[] };
export type EmulatorRunResult = RunResult<EmulatorMetrics> & { observations: Observations };

type Elf = { segments: { address: number; data: Uint8Array }[]; flashBytes: number; ramBytes: number };

/** PT_LOAD segments (by load address) and section sizes of a 32-bit little-endian ARM ELF. */
export function readElf(elf: Uint8Array): Elf {
  const view = new DataView(elf.buffer, elf.byteOffset, elf.byteLength);
  if (view.getUint32(0) !== 0x7f454c46 || elf[4] !== 1 || elf[5] !== 1) throw new Error("not a 32-bit little-endian ELF");
  const segments: Elf["segments"] = [];
  const [phoff, phsize, phnum] = [view.getUint32(28, true), view.getUint16(42, true), view.getUint16(44, true)];
  for (let i = 0; i < phnum; i++) {
    const p = phoff + i * phsize;
    if (view.getUint32(p, true) !== 1) continue; // PT_LOAD
    const [offset, paddr, filesz] = [view.getUint32(p + 4, true), view.getUint32(p + 12, true), view.getUint32(p + 16, true)];
    if (filesz) segments.push({ address: paddr, data: elf.subarray(offset, offset + filesz) });
  }
  let [flashBytes, ramBytes] = [0, 0];
  const [shoff, shsize, shnum] = [view.getUint32(32, true), view.getUint16(46, true), view.getUint16(48, true)];
  for (let i = 0; i < shnum; i++) {
    const s = shoff + i * shsize;
    const [type, flags, addr, size] = [view.getUint32(s + 4, true), view.getUint32(s + 8, true), view.getUint32(s + 12, true), view.getUint32(s + 20, true)];
    if (!(flags & 2) || size === 0) continue; // SHF_ALLOC only
    if (addr >= FLASH_BASE && addr < FLASH_BASE + FLASH_SIZE) flashBytes += size;
    else if (addr >= SRAM_BASE && addr < SRAM_BASE + SRAM_SIZE) {
      ramBytes += size;
      if (type !== 8) flashBytes += size; // .data also has its initial values in flash (not .bss, SHT_NOBITS)
    }
  }
  return { segments, flashBytes, ramBytes };
}

/** What happens on the board during the run: button presses, ADC channel values (12-bit), sensor temperature (°C). */
export type EmulatorRunOptions = { buttonPresses?: ButtonPress[]; adc?: Record<number, number[]>; temperature?: number };

export function runEmulator(image: Uint8Array, request: RunRequest, options: EmulatorRunOptions = request.board ?? {}): EmulatorRunResult {
  const { limits } = request;
  const elf = readElf(image);
  const flash = new Uint8Array(FLASH_SIZE).fill(0xff);
  for (const s of elf.segments) {
    if (s.address < FLASH_BASE || s.address + s.data.length > FLASH_BASE + FLASH_SIZE) throw new Error(`segment at 0x${s.address.toString(16)} is outside flash`);
    flash.set(s.data, s.address - FLASH_BASE);
  }
  const mcu = new Stm32F072();
  let exit: number | null = null;
  let breakCode: number | null = null;
  mcu.onBreak = (code) => {
    breakCode = code;
    if (code === 0) exit = mcu.core.registers[0]! | 0;
  };
  if (options.temperature !== undefined) mcu.sensor.temperature = options.temperature;
  mcu.start(flash, new TextEncoder().encode(request.stdin), options.buttonPresses, options.adc);

  const { core } = mcu;
  // RP2040's default clock is a SimulationClock (time advances only when ticked); its interface type is narrower.
  const clock = mcu.clock as unknown as { tick(nanos: number): void; readonly nanosToNextAlarm: number };
  const top = core.SP >>> 0;
  let minSp = top;
  const interrupts: Record<number, number> = {};
  let lastIpsr = 0;
  let nextEvent = mcu.nextEvent(-1);
  let fault: RunResult["fault"] = null;
  const nsPerCycle = () => 1e9 / mcu.hclk;

  while (breakCode === null && !mcu.fault) {
    if (core.cycles >= nextEvent) {
      mcu.processEvents(core.cycles);
      nextEvent = mcu.nextEvent(core.cycles);
    }
    if (core.cycles > limits.work) {
      fault = { type: "work-limit" };
      break;
    }
    if (mcu.outputBytes > limits.outputBytes) {
      fault = { type: "output-limit" };
      break;
    }
    if (core.waiting) {
      // Sleeping in wfi: jump to the next timer alarm or button edge, whichever comes first.
      const alarmNs = clock.nanosToNextAlarm;
      nextEvent = mcu.nextEvent(core.cycles);
      const edgeNs = Number.isFinite(nextEvent) ? Math.max(1, nextEvent - core.cycles) * nsPerCycle() : Infinity;
      const waitNs = Math.min(alarmNs > 0 ? alarmNs : Infinity, edgeNs);
      if (!Number.isFinite(waitNs)) {
        // An enabled interrupt with no event left in this run (a button nobody presses again): the firmware idles
        // until the cycle budget ends. With no interrupt enabled at all nothing could ever wake it: a bug.
        fault = core.enabledInterrupts
          ? { type: "work-limit" }
          : { type: "crash", message: "the core sleeps in wfi with nothing that could wake it (no enabled interrupt or timer)" };
        break;
      }
      const cycles = Math.max(1, Math.ceil(waitNs / nsPerCycle()));
      core.cycles += cycles;
      clock.tick(cycles * nsPerCycle());
      if (core.interruptsUpdated && core.checkForInterrupts()) core.waiting = false;
      continue;
    }
    clock.tick(core.executeInstruction() * nsPerCycle());
    // A timer register write may have armed an interrupt sooner than the event the loop knows about.
    if (mcu.eventsDirty) {
      mcu.eventsDirty = false;
      nextEvent = mcu.nextEvent(core.cycles);
    }
    if (core.SP >>> 0 < minSp) minSp = core.SP >>> 0;
    const ipsr = core.IPSR;
    if (ipsr !== lastIpsr && ipsr >= 2) interrupts[ipsr - 16] = (interrupts[ipsr - 16] ?? 0) + 1;
    lastIpsr = ipsr;
  }

  mcu.finish();
  // The stack ran below RAM (or into .data/.bss): reported as such, not as the bus fault it causes.
  if (minSp < SRAM_BASE + elf.ramBytes) fault = { type: "stack-overflow" };
  else if (mcu.fault) fault = { type: "crash", message: mcu.fault };
  else if (breakCode === BKPT_HARDFAULT) fault = { type: "crash", message: "HardFault: the core could not execute the program (invalid memory access, unaligned access or an undefined instruction)" };
  else if (breakCode === BKPT_UNHANDLED) fault = { type: "crash", message: `interrupt ${lastIpsr - 16} (exception ${lastIpsr}) is enabled but has no handler` };
  else if (breakCode !== null && breakCode !== 0) fault = { type: "crash", message: `breakpoint #${breakCode}` };

  const metrics: EmulatorMetrics = { kind: "emulator", cycles: core.cycles, flashBytes: elf.flashBytes, ramBytes: elf.ramBytes, stackPeakBytes: top - minSp };
  return {
    stdout: mcu.uartOutput.USART2 ?? "",
    stderr: "",
    exitCode: fault ? null : exit,
    fault,
    metrics,
    observations: { uart: { ...mcu.uartOutput }, pins: mcu.pins, pinsTruncated: mcu.pinsTruncated, interrupts, can: mcu.canFrames },
  };
}
