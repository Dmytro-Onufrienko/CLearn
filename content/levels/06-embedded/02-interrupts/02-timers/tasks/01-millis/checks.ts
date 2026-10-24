type Pin = { cycle: number; pin: string; level: 0 | 1 };
type Verdict = { ok: true } | { ok: false; message: string };

/** The changes of one pin, without a leading "low" (the pin starts low). */
function edges(pins: Pin[], name: string): Pin[] {
  const list = pins.filter((p) => p.pin === name);
  while (list.length && list[0]!.level === 0) list.shift();
  return list;
}

const MS = 8000;

export default function check(o: { pins: Pin[] }): Verdict {
  const pa5 = edges(o.pins, "PA5");
  if (pa5.length !== 4) return { ok: false, message: `PA5 changed ${pa5.length} times, expected 4` };
  for (let i = 1; i < pa5.length; i++) {
    const gap = pa5[i]!.cycle - pa5[i - 1]!.cycle;
    if (gap < 4 * MS || gap > 6 * MS) return { ok: false, message: `delay_ms(5) took ${(gap / MS).toFixed(2)} ms, expected between 4 and 6` };
  }
  return { ok: true };
}
