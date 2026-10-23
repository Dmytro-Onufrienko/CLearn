/**
 * General-purpose and basic timers (TIM1/2/3/6/7/14/15/16/17, RM0091 §13–§20), counting up. The counter is not
 * stepped every cycle: its state is brought up to the current cycle (`sync`) on register access, at the timer's
 * next interrupt (the run loop asks `nextEvent`) and at the end of the run, so PWM edges land on the pin timeline
 * at their exact cycles. Prescaler writes take effect at the next update event (or UG), as on the chip.
 */
export type TimerHost = {
  core: { cycles: number };
  /** Timer kernel clock in CPU cycles per timer clock (PCLK, ×2 when the APB prescaler is not 1). */
  cyclesPerTimerClock(): number;
  setInterrupt(irq: number, level: boolean): void;
  /** The pin a timer channel drives (GPIO in alternate function mode with the right AF), or null. */
  timerPin(timer: string, channel: number): string | null;
  recordPin(cycle: number, pin: string, level: 0 | 1): void;
  /** A register write may have moved the timer's next interrupt. */
  eventsChanged(): void;
};

const CR1 = 0x00, DIER = 0x0c, SR = 0x10, EGR = 0x14, CCMR1 = 0x18, CCMR2 = 0x1c, CCER = 0x20, CNT = 0x24, PSC = 0x28, ARR = 0x2c, CCR1 = 0x34;
const CEN = 1, OPM = 1 << 3, UIF = 1;

export class Timer {
  readonly name: string;
  private readonly host: TimerHost;
  private readonly irqUpdate: number;
  private readonly irqCompare: number;
  private readonly channels: number;
  private readonly regs = new Map<number, number>();
  private cnt = 0;
  /** Prescaler in use (PSC is buffered until the next update event). */
  private psc = 0;
  private last = 0;
  /** Cycles already elapsed inside the current tick at `last`. */
  private frac = 0;
  private levels: (0 | 1 | null)[] = [];

  constructor(host: TimerHost, name: string, irqUpdate: number, irqCompare: number, channels: number, bits32 = false) {
    this.host = host;
    this.name = name;
    this.irqUpdate = irqUpdate;
    this.irqCompare = irqCompare;
    this.channels = channels;
    this.regs.set(ARR, bits32 ? 0xffff_ffff : 0xffff);
    this.levels = Array(channels).fill(null);
  }

  private reg(offset: number) {
    return this.regs.get(offset) ?? 0;
  }
  private running() {
    return (this.reg(CR1) & CEN) !== 0;
  }
  private tickCycles() {
    return (this.psc + 1) * this.host.cyclesPerTimerClock();
  }
  private ccr(channel: number) {
    return this.reg(CCR1 + 4 * channel);
  }
  /** PWM mode 1 or 2 output of a channel, when enabled in CCER. */
  private pwm(channel: number): 1 | 2 | null {
    if (channel >= this.channels || !((this.reg(CCER) >>> (channel * 4)) & 1)) return null;
    const mode = (this.reg(channel < 2 ? CCMR1 : CCMR2) >>> ((channel % 2) * 8 + 4)) & 7;
    return mode === 6 ? 1 : mode === 7 ? 2 : null;
  }
  private outputLevel(channel: number, cnt: number): 0 | 1 {
    const high = cnt < this.ccr(channel) ? 1 : 0;
    const polarity = (this.reg(CCER) >>> (channel * 4 + 1)) & 1;
    return ((this.pwm(channel) === 1 ? high : 1 - high) ^ polarity) as 0 | 1;
  }
  private drive(cycle: number) {
    for (let ch = 0; ch < this.channels; ch++) {
      if (!this.pwm(ch)) continue;
      const pin = this.host.timerPin(this.name, ch);
      const level = this.outputLevel(ch, this.cnt);
      if (pin && level !== this.levels[ch]) this.host.recordPin(cycle, pin, level);
      this.levels[ch] = level;
    }
  }

  /** Brings the counter to cycle `now`: overflows set UIF, compare matches set CCxIF, PWM edges are recorded. */
  sync(now: number) {
    if (!this.running()) {
      this.last = now;
      return;
    }
    while (this.running()) {
      const tick = this.tickCycles();
      const arr = this.reg(ARR);
      const available = Math.floor((now - this.last + this.frac) / tick);
      // Next point of interest in ticks: a compare match or the update event.
      let step = arr - this.cnt + 1;
      for (let ch = 0; ch < this.channels; ch++) {
        const target = this.ccr(ch);
        if (target > this.cnt && target <= arr && target - this.cnt < step) step = target - this.cnt;
      }
      if (available < step) {
        this.cnt += available;
        this.frac = (now - this.last + this.frac) - available * tick;
        this.last = now;
        return;
      }
      const at = this.last - this.frac + step * tick;
      this.last = at;
      this.frac = 0;
      this.cnt += step;
      if (this.cnt > arr) this.update(at);
      for (let ch = 0; ch < this.channels; ch++) if (this.cnt === this.ccr(ch)) this.regs.set(SR, this.reg(SR) | (1 << (ch + 1)));
      this.drive(at);
      this.interrupts();
      // Fast-forward over whole periods when nothing on the pins needs each edge and flags are already set.
      const period = (arr + 1) * this.tickCycles();
      const periods = Math.floor((now - this.last) / period) - 1;
      if (periods > 0 && !this.drivesPins()) this.last += periods * period;
    }
  }

  private drivesPins() {
    for (let ch = 0; ch < this.channels; ch++) if (this.pwm(ch) && this.host.timerPin(this.name, ch)) return true;
    return false;
  }

  private update(at: number) {
    this.cnt = 0;
    this.psc = this.reg(PSC);
    this.regs.set(SR, this.reg(SR) | UIF);
    if (this.reg(CR1) & OPM) this.regs.set(CR1, this.reg(CR1) & ~CEN);
    void at;
  }

  /** Cycle of the next event that raises an enabled interrupt, or Infinity. */
  nextEvent(): number {
    if (!this.running()) return Infinity;
    const dier = this.reg(DIER);
    if (!(dier & 0x1f)) return Infinity;
    const tick = this.tickCycles();
    const arr = this.reg(ARR);
    let step = dier & UIF ? arr - this.cnt + 1 : Infinity;
    for (let ch = 0; ch < this.channels; ch++) {
      const target = this.ccr(ch);
      if (dier & (1 << (ch + 1)) && target > this.cnt && target <= arr) step = Math.min(step, target - this.cnt);
    }
    return Number.isFinite(step) ? Math.ceil(this.last - this.frac + step * tick) : Infinity;
  }

  private interrupts() {
    const pending = this.reg(SR) & this.reg(DIER);
    if (this.irqCompare === this.irqUpdate) this.host.setInterrupt(this.irqUpdate, (pending & 0x1f) !== 0);
    else {
      this.host.setInterrupt(this.irqUpdate, (pending & UIF) !== 0);
      this.host.setInterrupt(this.irqCompare, (pending & 0x1e) !== 0);
    }
  }

  read(offset: number): number {
    this.sync(this.host.core.cycles);
    if (offset === CNT) return this.cnt;
    return this.reg(offset);
  }

  write(offset: number, value: number) {
    const now = this.host.core.cycles;
    this.sync(now);
    value >>>= 0;
    if (offset === SR) this.regs.set(SR, this.reg(SR) & value); // rc_w0: writing 0 clears
    else if (offset === EGR) {
      if (value & 1) {
        this.update(now);
        this.frac = 0;
      }
      this.regs.set(SR, this.reg(SR) | ((value & 0x1e) as number));
    } else if (offset === CNT) {
      this.cnt = value;
      this.frac = 0;
    } else {
      const wasRunning = this.running();
      this.regs.set(offset, value);
      if (offset === CR1 && !wasRunning && this.running()) {
        this.last = now;
        this.frac = 0;
      }
    }
    this.drive(now);
    this.interrupts();
    this.host.eventsChanged();
  }
}
