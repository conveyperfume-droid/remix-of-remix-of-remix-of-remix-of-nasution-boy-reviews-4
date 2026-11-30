export function invoicePageSize(width: number, height: number) {
  if (width <= 0 || height <= 0) throw new Error("Ukuran invoice tidak valid");
  return { width: 210, height: 210 * height / width };
}

export async function waitForInvoiceImages(images: HTMLImageElement[]) {
  await Promise.all(images.map(async (image) => {
    image.loading = "eager";
    await image.decode();
    if (image.naturalWidth === 0 || image.naturalHeight === 0) {
      throw new Error("Gambar invoice belum berhasil dimuat");
    }
  }));
}

function blobToDataUrl(blob: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("Gambar invoice tidak valid"));
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

// Embed every invoice image as a data URL before capture so the export never
// depends on the capture library re-fetching the asset URLs itself; if an
// image cannot be fetched the download fails loudly instead of dropping it.
export async function inlineInvoiceImages(images: HTMLImageElement[]) {
  await Promise.all(images.map(async (image) => {
    if (image.src.startsWith("data:")) return;
    const response = await fetch(image.src);
    if (!response.ok) throw new Error("Gambar invoice tidak dapat diambil");
    const blob = await response.blob();
    if (!blob.type.startsWith("image/")) throw new Error("Gambar invoice tidak valid");
    image.src = await blobToDataUrl(blob);
    await image.decode();
  }));
}

let embeddedFonts: Promise<string> | undefined;

function getEmbeddedFonts() {
  embeddedFonts ??= (async () => {
    const fontLinks = Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]'))
      .filter((link) => link.href.startsWith("https://fonts.googleapis.com/"));
    const sheets = await Promise.all(fontLinks.map(async (link) => {
      const response = await fetch(link.href);
      if (!response.ok) throw new Error("Font invoice belum tersedia");
      let css = await response.text();
      const urls = [...new Set(Array.from(css.matchAll(/url\((https[^)]+)\)/g), (match) => match[1]).filter((url): url is string => Boolean(url)))];
      for (const url of urls) {
        const font = await fetch(url);
        if (!font.ok) throw new Error("Font invoice belum tersedia");
        const data = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("Font tidak valid"));
          reader.onerror = reject;
          void font.blob().then((blob) => reader.readAsDataURL(blob), reject);
        });
        css = css.replaceAll(url, data);
      }
      return css;
    }));
    return sheets.join("\n");
  })();
  return embeddedFonts;
}

export async function downloadInvoice(element: HTMLElement, format: "pdf" | "png") {
  await document.fonts.ready;
  const images = Array.from(element.querySelectorAll("img"));
  await waitForInvoiceImages(images);
  await inlineInvoiceImages(images);
  const { toPng } = await import("html-to-image");
  const image = await toPng(element, {
    pixelRatio: 3,
    fontEmbedCSS: await getEmbeddedFonts(),
    filter: (node) => !(node instanceof HTMLElement && node.dataset['exportExclude'] === "true"),
    backgroundColor: getComputedStyle(element).backgroundColor,
    // Export the actual screen layout, not the different print stylesheet.
    width: element.offsetWidth,
    height: element.offsetHeight,
  });
  if (format === "pdf") {
    const { jsPDF } = await import("jspdf");
    const bounds = invoicePageSize(element.offsetWidth, element.offsetHeight);
    const pdf = new jsPDF({ orientation: bounds.height >= bounds.width ? "portrait" : "landscape", unit: "mm", format: [bounds.width, bounds.height], compress: true });
    pdf.addImage(image, "PNG", 0, 0, bounds.width, bounds.height);
    pdf.save("Invoice_Nasution_Boy_3Second.pdf");
  } else {
    const link = document.createElement("a");
    link.href = image;
    link.download = "Invoice_Nasution_Boy_3Second.png";
    link.click();
  }
}
