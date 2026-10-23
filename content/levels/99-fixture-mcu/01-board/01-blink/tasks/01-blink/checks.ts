// PA5 must toggle every 8000 cycles (1 ms at 8 MHz), at least 8 times within the budget.
type Pin = { cycle: number; pin: string; level: 0 | 1 };
export default function check(o: { pins: Pin[] }): { ok: true } | { ok: false; message: string } {
  const pa5 = o.pins.filter((p) => p.pin === "PA5");
  if (pa5.length < 8) return { ok: false, message: `PA5 changed ${pa5.length} times, expected at least 8` };
  for (let i = 1; i < pa5.length; i++) {
    const gap = pa5[i]!.cycle - pa5[i - 1]!.cycle;
    if (Math.abs(gap - 8000) > 4) return { ok: false, message: `PA5 changes every ${gap} cycles, expected 8000 (1 ms)` };
  }
  return { ok: true };
}
