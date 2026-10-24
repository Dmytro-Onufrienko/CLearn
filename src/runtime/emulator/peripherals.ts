/**
 * SPI, I2C, DMA, bxCAN and ADC of the STM32F072 (RM0091 §28, §26, §10, §29, §13) with the virtual devices on the
 * emulated board. Transfers are instant: a byte written is exchanged at once, a DMA channel moves all its items when
 * its request comes. What is simplified: docs/emulator.md.
 *
 * Board devices: SPI1 + chip select PA4 — a 256-byte SPI EEPROM (25xx commands READ 0x03, WRITE 0x02, WREN 0x06,
 * RDSR 0x05); I2C1 — a temperature sensor at 0x48 (LM75: register 0 = temperature × 256) and a 256-byte EEPROM at
 * 0x50 (24C02); CAN — loopback, or a second node that answers each frame with the same data and id + 1; ADC —
 * channel values from the run's `board.adc` (12-bit), 0 otherwise.
 */
export type Host = {
  core: { cycles: number };
  setInterrupt(irq: number, level: boolean): void;
  stop(message: string): void;
  readUint32(address: number): number;
  readUint8(address: number): number;
  readUint16(address: number): number;
  writeUint32(address: number, value: number): void;
  writeUint8(address: number, value: number): void;
  writeUint16(address: number, value: number): void;
  /** Output level of a GPIO pin ("PA4"). */
  pinLevel(pin: string): 0 | 1;
  /** DMA request from a peripheral (DMA1 channel number). */
  dmaRequest(channel: number): void;
  /** A DMA channel was enabled: serve its peripheral's request if that is already active. */
  dmaKick(channel: number): void;
  canFrames: CanFrame[];
  adcInput: Record<number, number[]>;
};

export type CanFrame = { cycle: number; direction: "tx" | "rx"; id: number; extended: boolean; rtr: boolean; data: number[] };

type Register32 = { read(offset: number): number; write(offset: number, value: number): void };

// ---------------------------------------------------------------------------------------------------------------
/** SPI master with 8-bit frames. The SPI EEPROM answers on SPI1 while PA4 is low. */
export class Spi implements Register32 {
  private regs = new Map<number, number>([[0x04, 0x0700]]);
  private rx: number[] = [];
  private readonly host: Host;
  private readonly name: string;
  private readonly irq: number;
  private readonly device: SpiEeprom | null;
  constructor(host: Host, name: string, irq: number, device: SpiEeprom | null) {
    this.host = host;
    this.name = name;
    this.irq = irq;
    this.device = device;
  }
  read(offset: number) {
    if (offset === 0x08) return (this.rx.length ? 1 : 0) | 2 | (Math.min(this.rx.length, 3) << 9); // RXNE, TXE, FRLVL
    if (offset === 0x0c) {
      const value = this.rx.shift() ?? 0;
      this.update();
      return value;
    }
    return this.regs.get(offset) ?? 0;
  }
  write(offset: number, value: number) {
    if (offset === 0x0c) {
      const cr1 = this.regs.get(0) ?? 0;
      if (!(cr1 & (1 << 6))) return this.host.stop(`${this.name}->DR written while SPI is off: set SPE in ${this.name}->CR1`);
      if (!(cr1 & (1 << 2))) return this.host.stop(`${this.name} is not a master: set MSTR in ${this.name}->CR1 (the board's devices are slaves)`);
      const selected = this.device && this.host.pinLevel("PA4") === 0;
      this.rx.push(selected ? this.device!.exchange(value & 0xff) : 0xff);
      if (this.rx.length > 4) this.rx.shift(); // RX FIFO of 32 bits: older bytes are lost (overrun)
      this.update();
      return;
    }
    if (offset === 0x00 && this.device && !(value & (1 << 6))) this.device.deselect();
    this.regs.set(offset, value >>> 0);
    this.update();
  }
  /** PA4 went high: the transaction ends. */
  deselect() {
    this.device?.deselect();
  }
  private update() {
    const cr2 = this.regs.get(0x04) ?? 0;
    this.host.setInterrupt(this.irq, ((cr2 & (1 << 6)) !== 0 && this.rx.length > 0) || (cr2 & (1 << 7)) !== 0);
  }
  /** DMA request lines: TX (TXDMAEN, TXE is always set) and RX (RXDMAEN and data waiting). */
  requestActive(rx: boolean) {
    const cr2 = this.regs.get(0x04) ?? 0;
    return rx ? (cr2 & 1) !== 0 && this.rx.length > 0 : (cr2 & 2) !== 0;
  }
}

/** 25xx-style SPI EEPROM, 256 bytes. */
export class SpiEeprom {
  readonly memory = new Uint8Array(256).fill(0xff);
  private state: "command" | "address" | "read" | "write" | "status" | "idle" = "command";
  private command = 0;
  private address = 0;
  private writeEnabled = false;
  exchange(byte: number): number {
    switch (this.state) {
      case "command":
        this.command = byte;
        if (byte === 0x06 || byte === 0x04) this.writeEnabled = byte === 0x06;
        this.state = byte === 0x05 ? "status" : byte === 0x03 || byte === 0x02 ? "address" : "idle";
        return 0xff;
      case "address":
        this.address = byte;
        this.state = this.command === 0x03 ? "read" : "write";
        return 0xff;
      case "read": {
        const value = this.memory[this.address]!;
        this.address = (this.address + 1) & 0xff;
        return value;
      }
      case "write":
        if (this.writeEnabled) this.memory[this.address] = byte;
        this.address = (this.address & 0xf0) | ((this.address + 1) & 0x0f); // 16-byte page wraps
        return 0xff;
      case "status":
        return this.writeEnabled ? 0x02 : 0x00;
      default:
        return 0xff;
    }
  }
  deselect() {
    if (this.state === "write") this.writeEnabled = false; // a write cycle ends with WEL cleared
    this.state = "command";
  }
}

// ---------------------------------------------------------------------------------------------------------------
type I2cDevice = { write(bytes: number[]): void; read(count: number): number[] };

/** LM75 temperature sensor: register pointer, then temperature as a big-endian 16-bit value (°C × 256). */
export class Lm75 implements I2cDevice {
  temperature = 23.5;
  private pointer = 0;
  write(bytes: number[]) {
    if (bytes.length) this.pointer = bytes[0]!;
  }
  read(count: number) {
    const raw = this.pointer === 0 ? Math.round(this.temperature * 256) & 0xffff : 0;
    return Array.from({ length: count }, (_, i) => (i % 2 === 0 ? raw >> 8 : raw & 0xff));
  }
}

/** 24C02 EEPROM, 256 bytes: write = address then data (8-byte pages); read continues from the address. */
export class I2cEeprom implements I2cDevice {
  readonly memory = new Uint8Array(256).fill(0xff);
  private address = 0;
  write(bytes: number[]) {
    if (!bytes.length) return;
    this.address = bytes[0]!;
    for (const b of bytes.slice(1)) {
      this.memory[this.address] = b;
      this.address = (this.address & 0xf8) | ((this.address + 1) & 0x07);
    }
  }
  read(count: number) {
    return Array.from({ length: count }, () => {
      const v = this.memory[this.address]!;
      this.address = (this.address + 1) & 0xff;
      return v;
    });
  }
}

/** I2C master (CR2 START/NBYTES/AUTOEND, ISR TXIS/RXNE/TC/STOPF/NACKF). */
export class I2c implements Register32 {
  private regs = new Map<number, number>();
  private isr = 1; // TXE
  private remaining = 0;
  private reading = false;
  private written: number[] = [];
  private rx: number[] = [];
  private device: I2cDevice | null = null;
  private readonly host: Host;
  private readonly name: string;
  private readonly irq: number;
  private readonly devices: Record<number, I2cDevice>;
  constructor(host: Host, name: string, irq: number, devices: Record<number, I2cDevice>) {
    this.host = host;
    this.name = name;
    this.irq = irq;
    this.devices = devices;
  }
  read(offset: number) {
    if (offset === 0x18) return this.isr | (this.remaining > 0 || this.rx.length ? 1 << 15 : 0);
    if (offset === 0x24) {
      const value = this.rx.shift() ?? 0;
      this.remaining--;
      this.afterByte();
      return value;
    }
    return this.regs.get(offset) ?? 0;
  }
  write(offset: number, value: number) {
    value >>>= 0;
    if (offset === 0x1c) this.isr &= ~(value & ((1 << 3) | (1 << 4) | (1 << 5))); // ICR: ADDRCF, NACKCF, STOPCF
    else if (offset === 0x28) {
      this.written.push(value & 0xff);
      this.remaining--;
      this.isr &= ~2;
      this.afterByte();
    } else {
      this.regs.set(offset, value);
      if (offset === 0x04 && value & (1 << 13)) this.start(value);
      if (offset === 0x04 && value & (1 << 14)) this.finish();
    }
    this.update();
  }
  private start(cr2: number) {
    if (!((this.regs.get(0) ?? 0) & 1)) return this.host.stop(`${this.name}: START while the peripheral is off: set PE in ${this.name}->CR1`);
    if (this.device && !this.reading && this.written.length) this.device.write(this.written); // repeated start after a write
    this.written = [];
    const address = (cr2 >>> 1) & 0x7f;
    this.device = this.devices[address] ?? null;
    this.reading = (cr2 & (1 << 10)) !== 0;
    this.remaining = (cr2 >>> 16) & 0xff;
    this.regs.set(0x04, cr2 & ~(1 << 13));
    this.isr &= ~((1 << 6) | (1 << 5));
    if (!this.device) {
      this.isr |= (1 << 4) | (1 << 5); // NACKF, STOPF: nobody answered the address
      this.remaining = 0;
      return;
    }
    if (this.reading) this.rx = this.device.read(this.remaining);
    this.afterByte();
  }
  private afterByte() {
    if (this.reading) {
      this.isr = (this.isr & ~4) | (this.rx.length ? 4 : 0);
    } else if (this.remaining > 0) this.isr |= 2; // TXIS: next byte please
    if (this.remaining <= 0 && !this.rx.length) {
      if ((this.regs.get(0x04) ?? 0) & (1 << 25)) this.finish(); // AUTOEND
      else this.isr |= 1 << 6; // TC: the program sends START (restart) or STOP
    }
    this.update();
  }
  private finish() {
    if (this.device && !this.reading && this.written.length) this.device.write(this.written);
    this.written = [];
    this.device = null;
    this.isr = (this.isr | (1 << 5) | 1) & ~((1 << 6) | 2);
  }
  private update() {
    const cr1 = this.regs.get(0) ?? 0;
    const enabled = ((cr1 >>> 1) & 1 ? 2 : 0) | ((cr1 >>> 2) & 1 ? 4 : 0) | ((cr1 >>> 6) & 1 ? 1 << 6 : 0) | ((cr1 >>> 5) & 1 ? 1 << 5 : 0) | ((cr1 >>> 4) & 1 ? 1 << 4 : 0);
    this.host.setInterrupt(this.irq, (this.isr & enabled) !== 0);
  }
}

// ---------------------------------------------------------------------------------------------------------------
/** DMA1, channels 1–7 (CCR EN/TCIE/HTIE/DIR/CIRC/PINC/MINC/PSIZE/MSIZE/MEM2MEM, CNDTR, CPAR, CMAR). */
export class Dma implements Register32 {
  private regs = new Map<number, number>();
  private isr = 0;
  /** The channel's current addresses: as on the chip, CPAR/CMAR keep their programmed values during a transfer. */
  private readonly cursor = new Map<number, { par: number; mar: number; total: number }>();
  private readonly host: Host;
  constructor(host: Host) {
    this.host = host;
  }
  private ch(n: number, reg: number) {
    return this.regs.get(0x08 + 20 * (n - 1) + reg) ?? 0;
  }
  read(offset: number) {
    return offset === 0x00 ? this.isr : (this.regs.get(offset) ?? 0);
  }
  write(offset: number, value: number) {
    value >>>= 0;
    if (offset === 0x04) {
      this.isr &= ~value; // IFCR
      return this.update();
    }
    if (offset === 0x00) return;
    const wasEnabled = (this.regs.get(offset) ?? 0) & 1;
    this.regs.set(offset, value);
    const channel = Math.floor((offset - 0x08) / 20) + 1;
    if ((offset - 0x08) % 20 === 0 && value & 1) {
      if (!wasEnabled) this.cursor.set(channel, { par: this.ch(channel, 8), mar: this.ch(channel, 12), total: this.ch(channel, 4) & 0xffff });
      if (value & (1 << 14)) this.transfer(channel); // memory-to-memory starts at once
      else this.host.dmaKick(channel);
    }
    this.update();
  }
  /** A peripheral asks channel `n` for transfers: move items while it is enabled and items remain. */
  request(n: number) {
    if (this.ch(n, 0) & 1 && !(this.ch(n, 0) & (1 << 14))) this.transfer(n);
  }
  private transfer(n: number) {
    const ccr = this.ch(n, 0);
    let count = this.ch(n, 4) & 0xffff;
    if (!count) return;
    const size = (field: number) => [1, 2, 4][(ccr >>> field) & 3] ?? 4;
    const [psize, msize] = [size(8), size(10)];
    // DIR = 1: memory → peripheral port; also in MEM2MEM mode, where DIR = 0 copies from CPAR to CMAR.
    const fromMemory = (ccr & (1 << 4)) !== 0;
    const at = this.cursor.get(n) ?? { par: this.ch(n, 8), mar: this.ch(n, 12), total: count };
    let { par, mar } = at;
    const total = at.total;
    const read = (address: number, bytes: number) => (bytes === 1 ? this.host.readUint8(address) : bytes === 2 ? this.host.readUint16(address) : this.host.readUint32(address));
    const write = (address: number, bytes: number, v: number) => (bytes === 1 ? this.host.writeUint8(address, v) : bytes === 2 ? this.host.writeUint16(address, v) : this.host.writeUint32(address, v));
    // Peripheral-to-memory moves only what the peripheral has (one item per request); the others run to the end.
    const items = !fromMemory && !(ccr & (1 << 14)) ? 1 : count;
    for (let i = 0; i < items && count > 0; i++) {
      if (fromMemory) write(par, psize, read(mar, msize));
      else write(mar, msize, read(par, psize));
      if (ccr & (1 << 6)) par += psize; // PINC
      if (ccr & (1 << 7)) mar += msize; // MINC
      count--;
    }
    const base = 0x08 + 20 * (n - 1);
    this.regs.set(base + 4, count);
    this.cursor.set(n, { par, mar, total });
    const shift = 4 * (n - 1);
    if (count <= total / 2) this.isr |= (1 << (shift + 2)) | (1 << shift); // HTIF, GIF
    if (count === 0) {
      this.isr |= (1 << (shift + 1)) | (1 << shift); // TCIF, GIF
      if (ccr & (1 << 5)) {
        // circular: reload the count and both addresses
        this.regs.set(base + 4, total);
        this.cursor.set(n, { par: this.ch(n, 8), mar: this.ch(n, 12), total });
      }
    }
    this.update();
  }
  private update() {
    const pending = (n: number) => {
      const ccr = this.ch(n, 0);
      const flags = (this.isr >>> (4 * (n - 1))) & 0xe;
      return (flags & ccr & 0xe) !== 0;
    };
    this.host.setInterrupt(9, pending(1));
    this.host.setInterrupt(10, pending(2) || pending(3));
    this.host.setInterrupt(11, [4, 5, 6, 7].some(pending));
  }
}

// ---------------------------------------------------------------------------------------------------------------
/** bxCAN: initialization mode, 3 TX mailboxes, 2 RX FIFOs of 3, 14 filter banks (mask and list, 32-bit). */
export class Can implements Register32 {
  private regs = new Map<number, number>([[0x00, 0x0001_0002], [0x04, 0x0000_0c02], [0x08, 0x1c00_0000], [0x1c, 0x0123_0000], [0x200, 0x2a1c_0e01]]);
  private fifo: { rir: number; rdtr: number; rdlr: number; rdhr: number }[][] = [[], []];
  private readonly host: Host;
  constructor(host: Host) {
    this.host = host;
  }
  read(offset: number) {
    if (offset === 0x0c || offset === 0x10) {
      const f = (offset - 0x0c) / 4;
      return Math.min(this.fifo[f]!.length, 3) | ((this.regs.get(offset) ?? 0) & ~3);
    }
    if (offset >= 0x1b0 && offset < 0x1d0) {
      const f = offset >= 0x1c0 ? 1 : 0;
      const frame = this.fifo[f]![0];
      if (!frame) return 0;
      return [frame.rir, frame.rdtr, frame.rdlr, frame.rdhr][(offset & 0xf) / 4]!;
    }
    return this.regs.get(offset) ?? 0;
  }
  write(offset: number, value: number) {
    value >>>= 0;
    if (offset === 0x00) {
      // INRQ → INAK, SLEEP → SLAK at once.
      this.regs.set(0x00, value);
      this.regs.set(0x04, ((this.regs.get(0x04) ?? 0) & ~3) | (value & 1) | (value & 2 && !(value & 1) ? 2 : 0));
      return;
    }
    if (offset === 0x0c || offset === 0x10) {
      if (value & (1 << 5)) this.fifo[(offset - 0x0c) / 4]!.shift(); // RFOM: release the output mailbox
      return this.update();
    }
    if (offset === 0x08) {
      this.regs.set(0x08, (this.regs.get(0x08) ?? 0) & ~(value & 0x0007_0707)); // RQCPx/TXOKx write 1 to clear
      return this.update();
    }
    this.regs.set(offset, value);
    if (offset >= 0x180 && offset < 0x1b0 && (offset & 0xf) === 0 && value & 1) this.transmit((offset - 0x180) / 0x10);
    this.update();
  }
  private transmit(box: number) {
    const base = 0x180 + 0x10 * box;
    const tir = this.regs.get(base) ?? 0;
    if ((this.regs.get(0x04) ?? 0) & 1) return this.host.stop("CAN transmit request while in initialization mode: clear INRQ in CAN->MCR and wait for INAK = 0");
    this.regs.set(base, tir & ~1);
    const frame = this.decode(tir, this.regs.get(base + 4) ?? 0, this.regs.get(base + 8) ?? 0, this.regs.get(base + 12) ?? 0);
    this.host.canFrames.push({ ...frame, direction: "tx", cycle: this.host.core.cycles });
    this.regs.set(0x08, (this.regs.get(0x08) ?? 0) | (3 << (8 * box))); // RQCP, TXOK; mailbox empty again
    const loopback = ((this.regs.get(0x1c) ?? 0) >>> 30) & 1;
    // The simulated second node answers every frame with the same data and the next id (not in loopback).
    this.receive(loopback ? frame : { ...frame, id: (frame.id + 1) & (frame.extended ? 0x1fff_ffff : 0x7ff) });
  }
  private decode(rir: number, rdtr: number, rdlr: number, rdhr: number) {
    const extended = (rir & 4) !== 0;
    const id = extended ? rir >>> 3 : rir >>> 21;
    const dlc = Math.min(rdtr & 0xf, 8);
    const data = Array.from({ length: dlc }, (_, i) => (i < 4 ? (rdlr >>> (8 * i)) & 0xff : (rdhr >>> (8 * (i - 4))) & 0xff));
    return { id, extended, rtr: (rir & 2) !== 0, data };
  }
  private receive(frame: Omit<CanFrame, "cycle" | "direction">) {
    const rir = (frame.extended ? (frame.id << 3) | 4 : frame.id << 21) | (frame.rtr ? 2 : 0);
    const fifo = this.accept(rir);
    if (fifo === null) return;
    if (this.fifo[fifo]!.length >= 3) {
      this.regs.set(0x0c + 4 * fifo, (this.regs.get(0x0c + 4 * fifo) ?? 0) | (1 << 4)); // FOVR: overrun
      return;
    }
    let [rdlr, rdhr] = [0, 0];
    frame.data.forEach((b, i) => (i < 4 ? (rdlr |= b << (8 * i)) : (rdhr |= b << (8 * (i - 4)))));
    this.fifo[fifo]!.push({ rir: rir >>> 0, rdtr: frame.data.length, rdlr: rdlr >>> 0, rdhr: rdhr >>> 0 });
    this.host.canFrames.push({ ...frame, direction: "rx", cycle: this.host.core.cycles });
  }
  /** The FIFO of the first active filter bank that accepts the identifier register, or null (32-bit filters). */
  private accept(rir: number): 0 | 1 | null {
    const fa1r = this.regs.get(0x21c) ?? 0;
    const fm1r = this.regs.get(0x204) ?? 0;
    const ffa1r = this.regs.get(0x214) ?? 0;
    for (let bank = 0; bank < 14; bank++) {
      if (!((fa1r >>> bank) & 1)) continue;
      const [r1, r2] = [this.regs.get(0x240 + 8 * bank) ?? 0, this.regs.get(0x244 + 8 * bank) ?? 0];
      const id = rir & ~1;
      const hit = (fm1r >>> bank) & 1 ? id === (r1 & ~1) || id === (r2 & ~1) : ((id ^ r1) & r2 & ~1) === 0;
      if (hit) return ((ffa1r >>> bank) & 1) as 0 | 1;
    }
    return null;
  }
  private update() {
    const ier = this.regs.get(0x14) ?? 0;
    const tx = ier & 1 && (this.regs.get(0x08) ?? 0) & 0x0001_0101;
    const rx0 = ier & 2 && this.fifo[0]!.length > 0;
    const rx1 = ier & (1 << 4) && this.fifo[1]!.length > 0;
    this.host.setInterrupt(30, Boolean(tx || rx0 || rx1));
  }
}

// ---------------------------------------------------------------------------------------------------------------
/** ADC: calibration and enable are instant, a conversion of the selected channels finishes at once. */
export class Adc implements Register32 {
  private regs = new Map<number, number>();
  private isr = 0;
  private dr = 0;
  private sequence: number[] = [];
  private readonly host: Host;
  private readonly next: Record<number, number> = {};
  private inDma = false;
  private dmaPending = false;
  constructor(host: Host) {
    this.host = host;
  }
  read(offset: number) {
    if (offset === 0x00) return this.isr;
    if (offset === 0x40) {
      this.isr &= ~(1 << 2); // reading DR clears EOC
      const value = this.dr;
      this.convertNext();
      this.update();
      return value;
    }
    return this.regs.get(offset) ?? 0;
  }
  write(offset: number, value: number) {
    value >>>= 0;
    if (offset === 0x00) {
      this.isr &= ~value; // write 1 to clear
      return this.update();
    }
    if (offset === 0x08) {
      if (value & (1 << 31)) value &= ~(1 << 31); // ADCAL: calibration finishes at once
      if (value & 1) this.isr |= 1; // ADEN → ADRDY
      if (value & 2) {
        value &= ~3; // ADDIS
        this.isr &= ~1;
      }
      if (value & (1 << 2) && !(this.isr & 1)) return this.host.stop("ADC conversion started before the ADC is ready: set ADEN and wait for ADRDY");
    }
    this.regs.set(offset, value);
    if (offset === 0x08 && value & (1 << 2)) {
      this.sequence = Array.from({ length: 19 }, (_, ch) => ch).filter((ch) => ((this.regs.get(0x28) ?? 0) >>> ch) & 1);
      this.convertNext();
    }
    this.update();
  }
  private convertNext() {
    const cr = this.regs.get(0x08) ?? 0;
    if (!this.sequence.length) {
      if (cr & (1 << 2) && (this.regs.get(0x0c) ?? 0) & (1 << 13)) this.sequence = Array.from({ length: 19 }, (_, ch) => ch).filter((ch) => ((this.regs.get(0x28) ?? 0) >>> ch) & 1); // CONT
      else return void this.regs.set(0x08, cr & ~(1 << 2));
    }
    const ch = this.sequence.shift()!;
    const values = this.host.adcInput[ch] ?? [0];
    const i = this.next[ch] ?? 0;
    this.next[ch] = i + 1;
    this.dr = (values[Math.min(i, values.length - 1)] ?? 0) & 0xfff;
    this.isr |= 1 << 2;
    if (!this.sequence.length) this.isr |= 1 << 3; // EOS
    if ((this.regs.get(0x0c) ?? 0) & 1) this.requestDma();
  }

  /** DMA reads DR, which starts the next conversion and its request: loop here instead of recursing. */
  private requestDma() {
    if (this.inDma) return void (this.dmaPending = true);
    this.inDma = true;
    // Continuous conversions into a circular DMA buffer never end on the chip; the emulator stops after a while.
    for (let i = 0; i < 100_000; i++) {
      this.dmaPending = false;
      this.host.dmaRequest(1);
      if (!this.dmaPending) break;
    }
    this.inDma = false;
  }

  /** DMA request line (DMAEN and a conversion waiting in DR). */
  requestActive() {
    return ((this.regs.get(0x0c) ?? 0) & 1) !== 0 && (this.isr & (1 << 2)) !== 0;
  }
  private update() {
    this.host.setInterrupt(12, (this.isr & (this.regs.get(0x04) ?? 0) & 0x9f) !== 0);
  }
}
