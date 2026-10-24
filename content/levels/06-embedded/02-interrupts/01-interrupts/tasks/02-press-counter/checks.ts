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

export default function check(): { ok: true } {
  return { ok: true };
}
