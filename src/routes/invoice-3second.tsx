import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import pdf from "@/assets/Invoice_Nasution_Boy_3Second.pdf.asset.json";
import preview from "@/assets/invoice-3second.png.asset.json";

export const Route = createFileRoute("/invoice-3second")({
  head: () => ({
    meta: [
      { title: "Invoice 3Second — Nasution Boy" },
      { name: "description", content: "Invoice kerja sama Nasution Boy untuk Biensi Fesyenindo (3Second)." },
      { property: "og:title", content: "Invoice 3Second — Nasution Boy" },
      { property: "og:description", content: "Dokumen tagihan kerja sama Nasution Boy dan 3Second." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: InvoicePage,
});

function InvoicePage() {
  return (
    <div className="min-h-screen bg-ink text-ink-foreground">
      <header className="sticky top-0 z-10 border-b border-ink-foreground/15 bg-ink">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-4">
          <Button asChild variant="ghost" size="sm">
            <Link to="/"><ArrowLeft /> Kembali</Link>
          </Button>
          <Button asChild className="bg-bronze text-bronze-foreground hover:bg-bronze/90">
            <a href={pdf.url} download="Invoice_Nasution_Boy_3Second.pdf"><Download /> Unduh PDF</a>
          </Button>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 pb-12">
        <h1 className="py-6 font-logo text-3xl font-bold">Invoice Nasution Boy</h1>
        <img
          src={preview.url}
          alt="Invoice Nasution Boy untuk Biensi Fesyenindo (3Second), total Rp500.000, pembayaran melalui BCA atas nama Syahrul Ramadhani."
          width={1060}
          height={1500}
          className="h-auto w-full rounded-sm"
        />
      </main>
    </div>
  );
}