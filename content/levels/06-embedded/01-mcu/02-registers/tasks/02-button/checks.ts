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

/** The changes of one pin, without a leading "low" (the pin starts low). */
function edges(pins: Pin[], name: string): Pin[] {
  const list = pins.filter((p) => p.pin === name);
  while (list.length && list[0]!.level === 0) list.shift();
  return list;
}

const SLACK = 400;

export default function check(o: { pins: Pin[] }, test: Test): Verdict {
  const want = presses(test);
  const pa5 = edges(o.pins, "PA5");
  if (pa5.length !== 2 * want.length) {
    return { ok: false, message: `PA5 changed ${pa5.length} times, expected ${2 * want.length} (on and off for each of ${want.length} presses)` };
  }
  for (let i = 0; i < want.length; i++) {
    const on = pa5[2 * i]!, off = pa5[2 * i + 1]!, press = want[i]!;
    if (on.level !== 1 || on.cycle < press.at || on.cycle > press.at + SLACK)
      return { ok: false, message: `press ${i + 1}: LD2 should turn on right after cycle ${press.at}, but changed to ${on.level} at ${on.cycle}` };
    if (off.level !== 0 || off.cycle < press.until || off.cycle > press.until + SLACK)
      return { ok: false, message: `press ${i + 1}: LD2 should turn off right after cycle ${press.until}, but changed to ${off.level} at ${off.cycle}` };
  }
  return { ok: true };
}
