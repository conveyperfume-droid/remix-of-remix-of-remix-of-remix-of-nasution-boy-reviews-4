import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Check, MapPin, Play, Send } from "lucide-react";

import hero from "@/assets/illustration-creator.webp.asset.json";
import logoNb from "@/assets/logo-nb.png.asset.json";
import reel from "@/assets/reel-callum-cover.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { InstagramIcon, TiktokIcon } from "@/components/social-icons";
import { areas, categories, collabServices, collabAdvantages, profile, socials } from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nasution Boy — Review Kuliner & Wisata Jawa Barat" },
      { name: "description", content: "Review jujur kuliner, wisata, penginapan, dan UMKM di seluruh Jawa Barat oleh Nasution Boy. Terbuka untuk kerja sama brand." },
      { property: "og:title", content: "Nasution Boy — Review Kuliner & Wisata Jawa Barat" },
      { property: "og:description", content: "Review jujur kuliner, wisata, penginapan, dan UMKM se-Jawa Barat. Ajak kerja sama lewat DM." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Eyebrow({ children }: { children: string }) {
  return <p className="text-xs font-semibold uppercase text-primary">{children}</p>;
}

function Index() {
  return (
    <div className="creator-site bg-background text-foreground">
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        <img src={hero.url} alt="Ilustrasi kreator muda membawa kamera di kebun teh Jawa Barat" className="creator-hero-image absolute inset-0 -z-20 h-full w-full object-cover" fetchPriority="high" />
        <div className="creator-hero-overlay absolute inset-0 -z-10" />
        <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 bg-ink/50 px-6 py-5 lg:px-8">
          <a href="#" aria-label="Nasution Boy — halaman utama" className="flex items-center gap-3">
            <img src={logoNb.url} alt="" width={48} height={48} className="h-10 w-10 shrink-0 object-contain min-[400px]:h-12 min-[400px]:w-12" />
            <span className="font-logo text-base font-bold min-[400px]:text-xl">Nasution Boy<span className="block font-sans text-[9px] font-medium uppercase opacity-75 min-[400px]:text-[10px]">Content creator · Jawa Barat</span></span>
          </a>
          <nav aria-label="Navigasi utama" className="flex items-center gap-5">
            <a href="#review" className="hidden text-sm hover:underline sm:block">Review</a>
            <a href="#kolaborasi" className="hidden text-sm hover:underline sm:block">Kolaborasi</a>
            <Button asChild variant="outline" size="sm" className="border-ink-foreground/40 bg-transparent text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground">
              <a href={socials.instagramDm} target="_blank" rel="noreferrer">Hubungi <ArrowUpRight /></a>
            </Button>
          </nav>
        </header>
        <div className="creator-hero-content mx-auto max-w-6xl px-6 pb-8 pt-8 min-[400px]:pb-16 min-[400px]:pt-14 sm:pb-24 sm:pt-24 lg:px-8">
          <p className="mb-6 flex items-center gap-2 text-xs font-medium uppercase"><MapPin className="h-4 w-4" /> Cerita dari Jawa Barat</p>
          <h1 className="font-logo text-5xl font-bold leading-none min-[400px]:text-6xl sm:text-8xl">Nasution Boy<span className="text-bronze">.</span></h1>
          <p className="mt-6 max-w-lg font-display text-3xl leading-tight sm:text-4xl">Jalan, cobain, terus ceritain<br className="hidden sm:block" /> apa adanya.</p>
          <p className="mt-5 max-w-md text-sm leading-relaxed opacity-85">{profile.tagline}.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 bg-bronze px-5 text-bronze-foreground shadow-none hover:bg-bronze/90">
              <a href={socials.instagramDm} target="_blank" rel="noreferrer">Ajak kerja sama <ArrowUpRight /></a>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 border-ink-foreground/40 bg-transparent px-5 text-ink-foreground shadow-none hover:bg-ink-foreground/10 hover:text-ink-foreground">
              <a href="#review">Jelajahi review <ArrowDown /></a>
            </Button>
          </div>
        </div>
        <div className="border-t border-ink-foreground/20 bg-ink/75">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5 lg:px-8">
            <p className="text-xs opacity-75">Kuliner. Wisata. Penginapan. Produk lokal.</p>
            <div className="flex gap-5">
              <a href={socials.tiktok.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm hover:underline"><TiktokIcon className="h-4 w-4" /> TikTok <ArrowUpRight className="h-3 w-3" /></a>
              <a href={socials.instagram.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm hover:underline"><InstagramIcon className="h-4 w-4" /> Instagram <ArrowUpRight className="h-3 w-3" /></a>
            </div>
          </div>
        </div>
      </section>

      <main>
        <section id="review" className="mx-auto max-w-6xl scroll-mt-6 px-6 py-16 lg:px-8 lg:py-24" aria-labelledby="review-title">
          <div className="grid gap-5 md:grid-cols-2 md:items-end">
            <div><Eyebrow>01 / Yang saya review</Eyebrow><h2 id="review-title" className="mt-3 text-4xl leading-tight sm:text-5xl">Dicoba langsung.<br /><span className="italic text-primary">Diceritakan jujur.</span></h2></div>
            <p className="max-w-md text-sm leading-7 text-muted-foreground md:justify-self-end">{profile.bio}</p>
          </div>
          <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-6">
            {categories.map((category, index) => (
              <article key={category.title} className="group min-w-0">
                <div className="creator-artwork relative aspect-square">
                  <div className={`creator-artwork-frame creator-shape-${index + 1} h-full w-full overflow-hidden bg-muted`}>
                    <img src={category.image} alt={`Ilustrasi ${category.title}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105" />
                  </div>
                  <span className="creator-artwork-number absolute bottom-1 right-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-background bg-ink text-xs font-semibold text-ink-foreground">0{index + 1}</span>
                </div>
                <h3 className="mt-4 text-2xl leading-tight">{category.title}</h3>
                <p className="mt-2 text-xs leading-6 text-muted-foreground">{category.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-border bg-secondary/40" aria-labelledby="work-title">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center lg:px-8">
            <div>
              <Eyebrow>02 / Cerita kolaborasi</Eyebrow>
              <h2 id="work-title" className="mt-3 text-4xl leading-tight sm:text-5xl">Cerita produk,<br /><span className="italic">bukan sekadar promosi.</span></h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">Callum × 3Second. Dari konsep cerita dan arahan shooting, sampai konten yang tayang di Instagram.</p>
              <Button asChild variant="link" className="mt-5 h-auto px-0 py-2"><Link to="/storyline-callum">Lihat storyline Callum <ArrowUpRight /></Link></Button>
            </div>
            <a href="https://www.instagram.com/reel/DgU1MpTvmaH/" target="_blank" rel="noreferrer" aria-label="Tonton Reel Callum × 3Second di Instagram" className="group relative mx-auto block w-full max-w-[310px] overflow-hidden rounded-sm bg-ink">
              <img src={reel.url} alt="Cover Reel sandal Callum dari 3Second" loading="lazy" className="aspect-[9/12] w-full object-cover object-top" />
              <div className="creator-reel-overlay absolute inset-0" />
              <span className="absolute inset-0 flex items-center justify-center"><span className="flex h-14 w-14 items-center justify-center rounded-full border border-ink-foreground/70 bg-ink/20 text-ink-foreground transition-transform motion-safe:group-hover:scale-110"><Play className="ml-1 h-5 w-5 fill-current" /></span></span>
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-5 text-sm font-semibold text-ink-foreground">Callum × 3Second <ArrowUpRight className="h-5 w-5" /></span>
            </a>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-[1fr_1.3fr] lg:px-8 lg:py-20" aria-labelledby="area-title">
          <div><Eyebrow>03 / Wilayah liputan</Eyebrow><h2 id="area-title" className="mt-3 text-4xl sm:text-5xl">Ke mana pun<br /><span className="italic text-primary">di Jawa Barat.</span></h2><p className="mt-4 max-w-xs text-sm leading-7 text-muted-foreground">Dari pusat kota sampai sudut yang belum banyak diceritakan.</p></div>
          <ul className="grid grid-cols-2 self-start border-t border-border sm:grid-cols-3">
            {areas.map((area, index) => <li key={area} className="flex items-center gap-3 border-b border-border py-4"><span className="text-[10px] tabular-nums text-primary">{String(index + 1).padStart(2, "0")}</span><span className="text-sm font-medium">{area}</span></li>)}
          </ul>
        </section>

        <section id="kolaborasi" className="scroll-mt-6 bg-ink text-ink-foreground" aria-labelledby="collab-title">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
            <p className="text-xs font-semibold uppercase text-bronze">04 / Kerja sama brand</p>
            <div className="mt-4 grid gap-5 md:grid-cols-2 md:items-end">
              <h2 id="collab-title" className="text-4xl leading-tight sm:text-5xl">Usaha kamu,<br /><span className="italic">cerita kita berikutnya.</span></h2>
              <p className="max-w-md text-sm leading-7 opacity-75 md:justify-self-end">Yuk, bikin konten bareng. Saya datang, coba, lalu ceritakan bisnis kamu ke followers dengan cara yang jujur dan menarik.</p>
            </div>
            <ul className="mt-10 grid gap-6 border-y border-ink-foreground/20 py-8 sm:grid-cols-2 lg:grid-cols-4">
              {collabServices.map((service, index) => <li key={service.title}><span className="text-xs tabular-nums text-bronze">0{index + 1}</span><h3 className="mt-3 text-2xl">{service.title}</h3><p className="mt-2 text-xs leading-6 opacity-70">{service.description}</p></li>)}
            </ul>
            <ul className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
              {collabAdvantages.map((advantage) => <li key={advantage.title} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-bronze" /><div><p className="text-sm font-semibold">{advantage.title}</p><p className="mt-2 text-xs leading-6 opacity-70">{advantage.description}</p></div></li>)}
            </ul>
            <div className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-ink-foreground/20 pt-8 sm:flex-row sm:items-center">
              <p className="font-display text-3xl italic">Mulai dari ngobrol dulu.</p>
              <Button asChild size="lg" className="h-12 bg-bronze px-6 text-bronze-foreground shadow-none hover:bg-bronze/90"><a href={socials.instagramDm} target="_blank" rel="noreferrer"><Send /> Kirim DM di Instagram <ArrowUpRight /></a></Button>
            </div>
          </div>
        </section>
      </main>
      <footer className="mx-auto flex max-w-6xl flex-col justify-between gap-5 px-6 py-8 sm:flex-row sm:items-center lg:px-8">
        <div><p className="font-logo text-2xl font-bold">Nasution Boy.</p><p className="mt-1 text-xs text-muted-foreground">Jalan, cobain, ceritain. · Jawa Barat</p></div>
        <div className="flex gap-6 text-xs text-muted-foreground"><a href={socials.instagram.url} target="_blank" rel="noreferrer" className="hover:text-primary">{socials.instagram.handle}</a><a href={socials.tiktok.url} target="_blank" rel="noreferrer" className="hover:text-primary">{socials.tiktok.handle}</a></div>
      </footer>
    </div>
  );
}
