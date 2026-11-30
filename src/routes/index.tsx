import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check, Clock, MapPin, Send } from "lucide-react";
import { useEffect, useState } from "react";

import { InstagramIcon, WhatsAppIcon } from "@/components/social-icons";
import { dayNames, openingHours, services, studio, studioAdvantages } from "@/data/studio";
import { formatClock, formatPrice, isOpenNow, whatsAppBookingLink } from "@/lib/booking";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GGS Beauty Hairstudio — Salon & Barber di Bandung" },
      {
        name: "description",
        content:
          "Potong, warna, dan perawatan rambut di Bandung. Harga jelas di awal, booking tinggal kirim WhatsApp.",
      },
      { property: "og:title", content: "GGS Beauty Hairstudio — Salon & Barber di Bandung" },
      {
        property: "og:description",
        content: "Potong, warna, dan perawatan rambut. Lihat layanan dan harganya, lalu booking lewat WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-bronze">{children}</p>
  );
}

function OpenChip() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(isOpenNow(openingHours, new Date()));
  }, []);

  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em]">
      <span className={`h-1.5 w-1.5 rounded-full ${open ? "bg-bronze" : "bg-muted-foreground"}`} />
      {open ? "Sedang buka" : "Sedang tutup"}
    </p>
  );
}

function Index() {
  const generalBooking = whatsAppBookingLink(studio.whatsapp);

  return (
    <div className="min-h-screen overflow-x-hidden">
      <section className="relative bg-ink text-ink-foreground">
        <div className="mx-auto max-w-2xl px-6 pt-20 pb-16 text-center sm:pt-28">
          <Eyebrow>Salon &amp; Barber · Bandung</Eyebrow>
          <h1 className="mt-4 font-display text-6xl leading-[0.95] tracking-tight sm:text-7xl">
            {studio.name}
          </h1>
          <p className="mx-auto mt-5 max-w-md font-display text-xl italic opacity-75">{studio.tagline}</p>
          <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed opacity-70">{studio.intro}</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href={generalBooking}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-sm bg-bronze px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-bronze-foreground transition-opacity hover:opacity-90"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Booking lewat WhatsApp
            </a>
            <a
              href="#layanan"
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-ink-foreground/25 px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] transition-colors hover:border-bronze"
            >
              Lihat layanan &amp; harga
            </a>
          </div>

          <div className="mt-10">
            <OpenChip />
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-2xl px-6">
        <section id="layanan" className="mt-20 scroll-mt-6" aria-labelledby="layanan-title">
          <div className="text-center">
            <Eyebrow>Layanan &amp; harga</Eyebrow>
            <h2 id="layanan-title" className="mt-3 text-4xl sm:text-5xl">
              Pilih, lalu kirim lewat WhatsApp
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              Ketuk salah satu layanan di bawah — WhatsApp terbuka dengan nama layanan yang sudah tertulis.
              Tinggal tambah tanggal dan jam yang kamu mau.
            </p>
          </div>

          <ul className="mt-10 border-t border-border">
            {services.map((service) => (
              <li key={service.name}>
                <a
                  href={whatsAppBookingLink(studio.whatsapp, { service: service.name })}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 border-b border-border py-5 transition-colors hover:bg-card"
                >
                  <span className="min-w-0">
                    <span className="block text-lg leading-snug">{service.name}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </span>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-bronze">
                      <Clock className="h-3.5 w-3.5" />
                      {service.duration}
                    </span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block font-display text-2xl">{formatPrice(service.price)}</span>
                    <ArrowUpRight className="ml-auto mt-2 h-4 w-4 text-muted-foreground transition-colors group-hover:text-bronze" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-20" aria-labelledby="kenapa-title">
          <div className="text-center">
            <Eyebrow>Kenapa di GGS</Eyebrow>
            <h2 id="kenapa-title" className="mt-3 text-4xl sm:text-5xl">
              Rambut kamu dicek dulu, baru dikerjakan
            </h2>
          </div>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-sm bg-border sm:grid-cols-2">
            {studioAdvantages.map((advantage, index) => (
              <li key={advantage.title} className="bg-background p-6">
                <span className="text-xs tabular-nums text-bronze">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-2xl">{advantage.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{advantage.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-20" aria-labelledby="jam-title">
          <div className="text-center">
            <Eyebrow>Jam &amp; lokasi</Eyebrow>
            <h2 id="jam-title" className="mt-3 text-4xl sm:text-5xl">
              Mampir atau booking dulu
            </h2>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <ul className="border-t border-border">
              {dayNames.map((day, index) => {
                const hours = openingHours[index];
                return (
                  <li key={day} className="flex items-baseline justify-between gap-4 border-b border-border py-3">
                    <span className="font-display text-xl">{day}</span>
                    <span className={`text-sm tabular-nums ${hours ? "" : "text-muted-foreground"}`}>
                      {hours ? `${formatClock(hours.open)} – ${formatClock(hours.close)}` : "Tutup"}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="rounded-sm border border-border bg-card p-6">
              <MapPin className="h-5 w-5 text-bronze" />
              <p className="mt-3 text-lg leading-snug">{studio.address}</p>
              <a
                href={studio.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-bronze"
              >
                Buka di peta
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="mt-6 flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                Lebih pasti kalau booking dulu, jadi tidak perlu antre.
              </p>
            </div>
          </div>
        </section>
      </main>

      <section className="mt-24 bg-ink text-ink-foreground" aria-labelledby="booking-title">
        <div className="mx-auto max-w-2xl px-6 py-20 text-center">
          <Eyebrow>Booking</Eyebrow>
          <h2 id="booking-title" className="mt-3 text-4xl sm:text-5xl">
            Kirim layanan, tanggal, dan jamnya
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed opacity-70">
            Kami balas lewat WhatsApp untuk konfirmasi jadwal. Kalau jam yang kamu mau sudah penuh,
            kami tawarkan alternatif terdekat.
          </p>
          <a
            href={generalBooking}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex items-center justify-center gap-3 rounded-sm bg-bronze px-7 py-5 text-sm font-semibold uppercase tracking-[0.18em] text-bronze-foreground transition-opacity hover:opacity-90"
          >
            <Send className="h-4 w-4" />
            Chat WhatsApp sekarang
          </a>
        </div>
      </section>

      <footer className="bg-ink pb-10 text-ink-foreground">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 border-t border-ink-foreground/15 px-6 pt-8 text-sm opacity-70">
          <a href={studio.instagram.url} target="_blank" rel="noreferrer" aria-label="Instagram">
            <InstagramIcon className="h-5 w-5" />
          </a>
          <p className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" /> {studio.address}
          </p>
          <p>© {studio.name}</p>
        </div>
      </footer>
    </div>
  );
}
