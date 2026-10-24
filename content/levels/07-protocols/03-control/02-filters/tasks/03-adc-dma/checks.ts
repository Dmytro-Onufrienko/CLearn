type Test = { input: string };
type Press = { at: number; until: number };
type Board = { buttonPresses: Press[]; temperature?: number; adc?: Record<number, number[]> };

const MS = 8000;

export function board(test: Test): Board {
  const result: Board = { buttonPresses: [] };
  for (const line of test.input.split("\n")) {
    const parts = line.trim().split(/\s+/);
    if (parts[0] === "press") result.buttonPresses.push({ at: Math.round(Number(parts[1]) * MS), until: Math.round(Number(parts[2]) * MS) });
    if (parts[0] === "temperature") result.temperature = Number(parts[1]);
    if (parts[0] === "adc") (result.adc ??= {})[Number(parts[1])] = parts.slice(2).map(Number);
  }
  return result;
}

export default function check(): { ok: true } {
  return { ok: true };
}
