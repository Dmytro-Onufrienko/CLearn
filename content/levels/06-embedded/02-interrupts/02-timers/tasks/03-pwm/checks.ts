type Pin = { cycle: number; pin: string; level: 0 | 1 };
type Verdict = { ok: true } | { ok: false; message: string };

/** The changes of one pin, without a leading "low" (the pin starts low). */
function edges(pins: Pin[], name: string): Pin[] {
  const list = pins.filter((p) => p.pin === name);
  while (list.length && list[0]!.level === 0) list.shift();
  return list;
}

export default function check(o: { pins: Pin[] }): Verdict {
  const pa5 = edges(o.pins, "PA5");
  if (pa5.length < 12) return { ok: false, message: `PA5 changed ${pa5.length} times: is the PWM running on PA5?` };
  for (let i = 2; i + 2 < pa5.length; i += 2) {
    const rise = pa5[i]!, fall = pa5[i + 1]!, next = pa5[i + 2]!;
    if (rise.level !== 1 || fall.level !== 0) return { ok: false, message: "PA5 does not alternate between high and low" };
    const high = fall.cycle - rise.cycle, period = next.cycle - rise.cycle;
    if (Math.abs(period - 8000) > 8) return { ok: false, message: `PWM period is ${period} cycles, expected 8000 (1 kHz)` };
    if (Math.abs(high - 2000) > 8) return { ok: false, message: `PA5 is high for ${high} of ${period} cycles, expected 2000 (25 %)` };
  }
  return { ok: true };
}
