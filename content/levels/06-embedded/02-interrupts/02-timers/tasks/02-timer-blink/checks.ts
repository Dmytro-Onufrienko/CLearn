type Pin = { cycle: number; pin: string; level: 0 | 1 };
type Verdict = { ok: true } | { ok: false; message: string };

/** The changes of one pin, without a leading "low" (the pin starts low). */
function edges(pins: Pin[], name: string): Pin[] {
  const list = pins.filter((p) => p.pin === name);
  while (list.length && list[0]!.level === 0) list.shift();
  return list;
}

const PERIOD = 16000;

export default function check(o: { pins: Pin[] }): Verdict {
  const pa5 = edges(o.pins, "PA5");
  if (pa5.length < 5) return { ok: false, message: `PA5 changed ${pa5.length} times, expected a toggle every 2 ms` };
  for (let i = 2; i < pa5.length; i++) {
    const gap = pa5[i]!.cycle - pa5[i - 1]!.cycle;
    if (Math.abs(gap - PERIOD) > 40) return { ok: false, message: `PA5 toggles every ${gap} cycles, expected ${PERIOD} (2 ms)` };
  }
  return { ok: true };
}
