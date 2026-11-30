import { describe, expect, it } from "vitest";
import { invoicePageSize } from "@/lib/invoice-export";

describe("Invoice export proportions", () => {
  it("sizes the PDF exactly to the desktop invoice frame without outer margins", () => {
    const bounds = invoicePageSize(736, 1390);
    expect(bounds.width).toBe(210);
    expect(bounds.height).toBeCloseTo(396.6032608695652);
    expect(bounds.width / bounds.height).toBeCloseTo(736 / 1390);
  });
  it("preserves the taller mobile invoice without cropping", () => {
    const bounds = invoicePageSize(427, 1700);
    expect(bounds.height).toBeCloseTo(836.0655737704918);
    expect(bounds.width / bounds.height).toBeCloseTo(427 / 1700);
  });
});