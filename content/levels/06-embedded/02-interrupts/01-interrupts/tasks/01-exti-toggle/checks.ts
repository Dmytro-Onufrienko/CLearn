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

const SLACK = 800;

export default function check(o: { pins: Pin[] }, test: Test): Verdict {
  const want = presses(test);
  const pa5 = edges(o.pins, "PA5");
  if (pa5.length !== want.length) return { ok: false, message: `LD2 toggled ${pa5.length} times for ${want.length} presses: expected one toggle per press` };
  for (let i = 0; i < want.length; i++) {
    const t = pa5[i]!, press = want[i]!;
    if (t.cycle < press.at || t.cycle > press.at + SLACK) return { ok: false, message: `press ${i + 1} at cycle ${press.at}: LD2 toggled at ${t.cycle}, expected right after the press` };
  }
  return { ok: true };
}
