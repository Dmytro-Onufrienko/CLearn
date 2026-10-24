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

type Observations = { interrupts: Record<number, number> };

export default function check(o: Observations): { ok: true } | { ok: false; message: string } {
  return (o.interrupts[28] ?? 0) > 0 ? { ok: true } : { ok: false, message: "USART2_IRQHandler never ran: receive the commands in the interrupt" };
}
