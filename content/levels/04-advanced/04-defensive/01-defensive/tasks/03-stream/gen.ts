/** About n bytes of frames with one to four readings, a junk byte between frames and every fifth frame corrupted. */
export default function generate(n: number): string {
  let s = 2024;
  const next = () => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const bytes: number[] = [];
  const view = new DataView(new ArrayBuffer(4));
  for (let k = 0; bytes.length < n; k++) {
    const count = 1 + (next() % 4);
    const frame = [0x55, 0xaa, count];
    for (let i = 0; i < count; i++) {
      const id = next() % 65536;
      view.setFloat32(0, (next() % 2000) / 8 - 125);
      frame.push(id >> 8, id & 255, view.getUint8(0), view.getUint8(1), view.getUint8(2), view.getUint8(3));
    }
    let sum = frame.reduce((x, b) => x + b, 0) & 0xffff;
    if (k % 5 === 4) sum ^= 1;
    frame.push(sum & 255, sum >> 8);
    bytes.push(...frame, next() & 255);
  }
  return `${bytes.length}\n${bytes.map((b) => b.toString(16).padStart(2, "0")).join(" ")}\n`;
}
