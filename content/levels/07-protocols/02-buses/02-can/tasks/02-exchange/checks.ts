type Frame = { direction: "tx" | "rx"; id: number };

export default function check(o: { can: Frame[] }): { ok: true } | { ok: false; message: string } {
  const tx = o.can.filter((f) => f.direction === "tx").length;
  return tx > 0 ? { ok: true } : { ok: false, message: "no frame went out on the CAN bus" };
}
