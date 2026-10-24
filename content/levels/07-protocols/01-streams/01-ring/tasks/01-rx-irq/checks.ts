type Observations = { interrupts: Record<number, number> };

export default function check(o: Observations): { ok: true } | { ok: false; message: string } {
  const runs = o.interrupts[28] ?? 0;
  return runs > 0 ? { ok: true } : { ok: false, message: "USART2_IRQHandler never ran: receive the bytes in the interrupt, not by polling" };
}
