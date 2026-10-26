/** n fields of random types. */
export default function generate(n: number): string {
  let s = 2024;
  const next = (): number => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const types = ["char", "int8_t", "uint8_t", "int16_t", "uint16_t", "int32_t", "uint32_t", "float", "int64_t", "uint64_t", "double"];
  const fields: string[] = [];
  for (let i = 0; i < n; i++) fields.push(types[next() % types.length]!);
  return `${n}\n${fields.join(" ")}\n`;
}
