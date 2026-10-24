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
  const levels = pa5.map((p) => p.level).join("");
  if (levels !== "101010") return { ok: false, message: `PA5 went ${levels || "nowhere"}, expected 1 0 1 0 1 0 (three blinks)` };
  for (let i = 1; i < pa5.length; i++) {
    const gap = pa5[i]!.cycle - pa5[i - 1]!.cycle;
    if (gap < 1000) return { ok: false, message: `PA5 changed after only ${gap} cycles: keep each state for at least 1000 cycles` };
  }
  return { ok: true };
}
