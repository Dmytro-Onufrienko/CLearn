type Test = { input: string };
type Press = { at: number; until: number };

const MS = 8000;

/** "press AT UNTIL" lines of the test input, in milliseconds. */
function presses(test: Test): Press[] {
  return test.input
    .split("\n")
    .map((line) => line.trim().split(/\s+/))
    .filter((parts) => parts[0] === "press")
    .map((parts) => ({ at: Math.round(Number(parts[1]) * MS), until: Math.round(Number(parts[2]) * MS) }));
}

export function board(test: Test): { buttonPresses: Press[] } {
  return { buttonPresses: presses(test) };
}

type Pin = { cycle: number; pin: string; level: 0 | 1 };
type Verdict = { ok: true } | { ok: false; message: string };

const DUTY = [0, 0.25, 0.75];

/** The share of [from, to) during which PA5 is high. */
function duty(pins: Pin[], from: number, to: number): number {
  let level = 0;
  let at = from;
  let high = 0;
  for (const p of pins) {
    if (p.pin !== "PA5") continue;
    if (p.cycle <= from) {
      level = p.level;
      continue;
    }
    if (p.cycle >= to) break;
    if (level) high += p.cycle - at;
    level = p.level;
    at = p.cycle;
  }
  if (level) high += to - at;
  return high / (to - from);
}

export default function check(o: { pins: Pin[] }, test: Test): Verdict {
  const all = presses(test);
  const real = all.filter((p) => p.until - p.at > 6 * MS);
  const windows: { from: number; to: number; mode: number }[] = [{ from: MS, to: (real[0]?.at ?? 40 * MS) - MS, mode: 0 }];
  real.forEach((p, k) => {
    const start = p.at + 5 * MS;
    const next = real[k + 1];
    windows.push({ from: start + 3 * MS, to: Math.min(start + 40 * MS, next ? next.at - MS : Infinity), mode: (k + 1) % 3 });
  });
  for (const w of windows) {
    const d = duty(o.pins, w.from, w.to);
    if (Math.abs(d - DUTY[w.mode]!) > 0.03) {
      return { ok: false, message: `between ${(w.from / MS).toFixed(0)} and ${(w.to / MS).toFixed(0)} ms LD2 is on ${(100 * d).toFixed(0)} % of the time, expected ${100 * DUTY[w.mode]!} % (mode ${["IDLE", "READY", "ALARM"][w.mode]})` };
    }
  }
  return { ok: true };
}
