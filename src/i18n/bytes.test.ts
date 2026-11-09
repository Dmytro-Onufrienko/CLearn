import { describe, expect, it } from "vitest";
import { formatBytes } from "./bytes";

describe("formatBytes", () => {
  it("keeps small measurements in bytes", () => {
    expect(formatBytes(0, "en")).toBe("0 B");
    expect(formatBytes(48, "en")).toBe("48 B");
    expect(formatBytes(1023, "en")).toBe("1,023 B");
  });

  it("moves to the largest unit that keeps the value at least 1", () => {
    expect(formatBytes(1536, "en")).toBe("1.5 KB");
    expect(formatBytes(12.25 * 1024 * 1024, "en")).toBe("12.25 MB");
    expect(formatBytes(1024 * 1024 * 1024 * 3, "en")).toBe("3 GB");
  });

  it("uses Ukrainian units and decimal comma", () => {
    expect(formatBytes(48, "uk")).toBe("48 Б");
    expect(formatBytes(1536, "uk")).toBe("1,5 КБ");
  });
});
