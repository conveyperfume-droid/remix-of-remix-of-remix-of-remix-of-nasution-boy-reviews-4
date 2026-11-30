import { describe, expect, it, vi } from "vitest";
import { inlineInvoiceImages, invoicePageSize, waitForInvoiceImages } from "@/lib/invoice-export";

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

  it("loads and decodes lazy invoice images before capture", async () => {
    const image = document.createElement("img");
    const decode = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(image, "decode", { configurable: true, value: decode });
    Object.defineProperty(image, "naturalWidth", { configurable: true, value: 360 });
    Object.defineProperty(image, "naturalHeight", { configurable: true, value: 640 });
    image.loading = "lazy";

    await waitForInvoiceImages([image]);

    expect(image.loading).toBe("eager");
    expect(decode).toHaveBeenCalledOnce();
  });

  it("stops the download instead of silently omitting an unloaded image", async () => {
    const image = document.createElement("img");
    Object.defineProperty(image, "decode", { configurable: true, value: vi.fn().mockResolvedValue(undefined) });
    Object.defineProperty(image, "naturalWidth", { configurable: true, value: 0 });
    Object.defineProperty(image, "naturalHeight", { configurable: true, value: 0 });

    await expect(waitForInvoiceImages([image])).rejects.toThrow("Gambar invoice belum berhasil dimuat");
  });

  it("embeds invoice images as data URLs so the export cannot silently drop them", async () => {
    const image = document.createElement("img");
    Object.defineProperty(image, "decode", { configurable: true, value: vi.fn().mockResolvedValue(undefined) });
    image.src = "https://example.com/logo.png";
    const blob = new Blob(["fake"], { type: "image/png" });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, blob: async () => blob }));

    await inlineInvoiceImages([image]);

    expect(image.src).toMatch(/^data:image\/png;base64,/);
    vi.unstubAllGlobals();
  });

  it("stops the download when an invoice image cannot be fetched", async () => {
    const image = document.createElement("img");
    image.src = "https://example.com/cover.jpg";
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));

    await expect(inlineInvoiceImages([image])).rejects.toThrow("Gambar invoice tidak dapat diambil");
    vi.unstubAllGlobals();
  });
});