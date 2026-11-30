import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check, MapPin, Send } from "lucide-react";

import hero from "@/assets/hero-tea-hills.webp.asset.json";
import logoNb from "@/assets/logo-nb.png.asset.json";
import { InstagramIcon, TiktokIcon } from "@/components/social-icons";
import { areas, categories, collabServices, collabAdvantages, profile, socials } from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nasution Boy — Review Kuliner & Wisata Jawa Barat" },
      {
        name: "description",
        content:
          "Review jujur kuliner, wisata, penginapan, dan UMKM di seluruh Jawa Barat oleh Nasution Boy. Terbuka untuk kerja sama brand.",
      },
      { property: "og:title", content: "Nasution Boy — Review Kuliner & Wisata Jawa Barat" },
      {
        property: "og:description",
        content: "Review jujur kuliner, wisata, penginapan, dan UMKM se-Jawa Barat. Ajak kerja sama lewat DM.",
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

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <section className="relative">
        <div className="relative h-[58vh] min-h-[380px] max-h-[620px] w-full">
          <img
            src={hero.url}
            alt="Perkebunan teh berkabut di pegunungan Jawa Barat"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0" style={{ backgroundImage: "var(--overlay-hero)" }} />
        </div>

        <div className="relative mx-auto -mt-40 max-w-2xl px-6 text-center">
          <img
            src={logoNb.url}
            alt="Logo Nasution Boy"
            width={160}
            height={160}
            className="mx-auto h-40 w-40 object-contain drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]"
          />
          <div className="mt-6">
            <Eyebrow>Content Creator · Jawa Barat</Eyebrow>
          </div>
          <h1 className="mt-3 font-logo text-6xl font-bold leading-none tracking-tight sm:text-7xl">
            {profile.name}
          </h1>
          <p className="mx-auto mt-4 max-w-md font-display text-xl italic text-muted-foreground">
            {profile.tagline}
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-2xl px-6">
        <nav className="mt-10 grid gap-3" aria-label="Tautan utama">
          <a
            href={socials.instagramDm}
            target="_blank"
            rel="noreferrer"
            className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-sm bg-ink px-6 py-5 text-ink-foreground transition-colors hover:bg-foreground"
          >
            <span className="min-w-0 text-left">
              <span className="block text-sm font-semibold uppercase tracking-[0.18em]">Ajak kerja sama</span>
              <span className="mt-1 block text-sm opacity-70">Untuk brand, kafe, hotel &amp; UMKM</span>
            </span>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-bronze transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          {[
            { label: "TikTok", handle: socials.tiktok.handle, url: socials.tiktok.url, Icon: TiktokIcon },
            { label: "Instagram", handle: socials.instagram.handle, url: socials.instagram.url, Icon: InstagramIcon },
          ].map(({ label, handle, url, Icon }) => (
            <a
              key={label}
              href={url}
              target="_blank"
              rel="noreferrer"
              className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-sm border border-border bg-card px-6 py-4 transition-colors hover:border-bronze"
            >
              <Icon className="h-5 w-5 shrink-0" />
              <span className="min-w-0 text-left">
                <span className="block text-sm font-semibold">{label}</span>
                <span className="block truncate text-sm text-muted-foreground">{handle}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-bronze" />
            </a>
          ))}
        </nav>

        <p className="mx-auto mt-12 max-w-lg text-center leading-relaxed text-muted-foreground">
          {profile.bio}
        </p>

        <section className="mt-20" aria-labelledby="review-title">
          <div className="text-center">
            <Eyebrow>Yang saya review</Eyebrow>
            <h2 id="review-title" className="mt-3 text-4xl sm:text-5xl">Dicoba langsung, diceritakan apa adanya</h2>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4">
            {categories.map((category) => (
              <article key={category.title} className="group relative aspect-[4/5] overflow-hidden rounded-sm bg-muted">
                <img
                  src={category.image}
                  alt={category.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0" style={{ backgroundImage: "var(--overlay-card)" }} />
                <div className="absolute inset-x-0 bottom-0 p-4 text-ink-foreground sm:p-5">
                  <h3 className="text-2xl leading-tight sm:text-3xl">{category.title}</h3>
                  <p className="mt-1 hidden text-xs leading-relaxed opacity-85 sm:block">{category.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-20" aria-labelledby="area-title">
          <div className="text-center">
            <Eyebrow>Wilayah liputan</Eyebrow>
            <h2 id="area-title" className="mt-3 text-4xl sm:text-5xl">Seluruh Jawa Barat</h2>
          </div>
          <ul className="mt-10 grid grid-cols-2 border-t border-border sm:grid-cols-3">
            {areas.map((area, index) => (
              <li key={area} className="flex items-baseline gap-3 border-b border-border py-4">
                <span className="w-6 shrink-0 text-xs tabular-nums text-bronze">{String(index + 1).padStart(2, "0")}</span>
                <span className="font-display text-xl">{area}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <section className="mt-24 bg-ink text-ink-foreground" aria-labelledby="collab-title">
        <div className="mx-auto max-w-2xl px-6 py-20">
          <div className="text-center">
            <Eyebrow>Kerja sama brand</Eyebrow>
            <h2 id="collab-title" className="mt-3 text-4xl sm:text-5xl">Punya usaha di Jawa Barat?</h2>
            <p className="mx-auto mt-4 max-w-md leading-relaxed opacity-75">
              Yuk, bikin konten bareng. Saya datang, coba, lalu ceritakan bisnis kamu ke followers dengan cara yang jujur dan menarik.
            </p>
          </div>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-sm bg-ink-foreground/15 sm:grid-cols-2">
            {collabServices.map((service, index) => (
              <li key={service.title} className="bg-ink p-6">
                <span className="text-xs tabular-nums text-bronze">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-2xl">{service.title}</h3>
                <p className="mt-1 text-sm leading-relaxed opacity-70">{service.description}</p>
              </li>
            ))}
          </ul>
          <h3 className="mt-14 text-center text-xs font-semibold uppercase tracking-[0.3em] text-bronze">Kenapa kerja sama dengan Nasution Boy</h3>
          <ul className="mt-6 space-y-4">
            {collabAdvantages.map((advantage) => (
              <li key={advantage.title} className="flex gap-4 rounded-sm border border-ink-foreground/15 p-5">
                <Check className="mt-1 h-5 w-5 shrink-0 text-bronze" />
                <div>
                  <p className="text-xl">{advantage.title}</p>
                  <p className="mt-1 text-sm leading-relaxed opacity-70">{advantage.description}</p>
                </div>
              </li>
            ))}
          </ul>
          <a
            href={socials.instagramDm}
            target="_blank"
            rel="noreferrer"
            className="mt-10 flex items-center justify-center gap-3 rounded-sm bg-bronze px-6 py-5 text-sm font-semibold uppercase tracking-[0.18em] text-bronze-foreground transition-opacity hover:opacity-90"
          >
            <Send className="h-4 w-4" />
            Kirim DM di Instagram
          </a>
        </div>
      </section>

      <footer className="bg-ink pb-10 text-ink-foreground">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 border-t border-ink-foreground/15 px-6 pt-8 text-sm opacity-70">
          <div className="flex items-center gap-5">
            <a href={socials.tiktok.url} target="_blank" rel="noreferrer" aria-label="TikTok">
              <TiktokIcon className="h-5 w-5" />
            </a>
            <a href={socials.instagram.url} target="_blank" rel="noreferrer" aria-label="Instagram">
              <InstagramIcon className="h-5 w-5" />
            </a>
          </div>
          <p className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" /> © {profile.name} · Jawa Barat
          </p>
        </div>
      </footer>
    </div>
  );
}
