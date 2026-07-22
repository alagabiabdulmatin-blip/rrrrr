import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import p1 from "@/assets/p1.jpg";
import p2 from "@/assets/p2.jpg";
import p3 from "@/assets/p3.jpg";
import p4 from "@/assets/p4.jpg";
import p5 from "@/assets/p5.jpg";
import p6 from "@/assets/p6.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "mprjan — Handcrafted Home Accessories" },
      { name: "description", content: "mprjan curates handcrafted ceramics, textiles, and objects to bring warmth and character to your home." },
      { property: "og:title", content: "mprjan — Handcrafted Home Accessories" },
      { property: "og:description", content: "Curated handcrafted home accessories: ceramics, textiles, and everyday objects." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const WHATSAPP_NUMBER = "1234567890"; // placeholder

const products = [
  { name: "Terracotta Vase", price: "$48", img: p1 },
  { name: "Linen Throw", price: "$72", img: p2 },
  { name: "Brass Candle Holder", price: "$36", img: p3 },
  { name: "Rattan Basket", price: "$54", img: p4 },
  { name: "Sage Stoneware Mugs", price: "$28", img: p5 },
  { name: "Olive Wood Board", price: "$62", img: p6 },
];

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-6 md:px-12 py-6">
        <a href="#top" className="font-display text-2xl tracking-tight text-background mix-blend-difference">mprjan</a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-background mix-blend-difference">
          <a href="#shop" className="hover:opacity-70">Shop</a>
          <a href="#about" className="hover:opacity-70">About</a>
          <a href="#contact" className="hover:opacity-70">Contact</a>
        </nav>
      </header>

      {/* Hero */}
      <section id="top" className="relative min-h-[92vh] grid md:grid-cols-2">
        <div className="flex flex-col justify-end p-8 md:p-16 lg:p-24 order-2 md:order-1">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-6">Est. 2024 · Handcrafted</p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-ink">
            Objects made<br/>
            <em className="italic text-clay">to be lived with.</em>
          </h1>
          <p className="mt-8 max-w-md text-lg text-muted-foreground">
            A quiet collection of ceramics, textiles, and everyday things — sourced from small makers and shaped by patient hands.
          </p>
          <div className="mt-10 flex gap-4">
            <a href="#shop" className="inline-flex items-center justify-center rounded-full bg-ink px-7 py-3 text-sm text-background hover:bg-clay transition-colors">
              Shop the collection
            </a>
            <a href="#about" className="inline-flex items-center justify-center rounded-full border border-ink/20 px-7 py-3 text-sm text-ink hover:bg-secondary transition-colors">
              Our story
            </a>
          </div>
        </div>
        <div className="relative order-1 md:order-2 min-h-[50vh] md:min-h-full">
          <img src={hero} alt="Handcrafted home accessories arranged in warm light" className="absolute inset-0 h-full w-full object-cover" width={1024} height={1024} />
        </div>
      </section>

      {/* Shop */}
      <section id="shop" className="px-6 md:px-12 lg:px-24 py-24 md:py-32">
        <div className="flex items-end justify-between mb-16 flex-wrap gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">The collection</p>
            <h2 className="font-display text-4xl md:text-5xl text-ink max-w-xl">Small pieces, chosen with care.</h2>
          </div>
          <p className="text-muted-foreground max-w-sm">Six new arrivals for the season — each one made in limited quantities.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14">
          {products.map((p, i) => (
            <article key={p.name} className="group cursor-pointer">
              <div className="relative overflow-hidden bg-secondary aspect-[4/5]">
                <img src={p.img} alt={p.name} loading="lazy" width={1024} height={1024} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute top-4 left-4 text-xs font-mono text-ink/60">0{i+1}</span>
              </div>
              <div className="mt-5 flex items-baseline justify-between">
                <h3 className="font-display text-xl text-ink">{p.name}</h3>
                <span className="text-sm text-muted-foreground">{p.price}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-secondary px-6 md:px-12 lg:px-24 py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-4">
            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">About mprjan</p>
          </div>
          <div className="md:col-span-8 max-w-2xl">
            <h2 className="font-display text-4xl md:text-5xl text-ink leading-tight">
              We believe a home should hold <em className="italic text-clay">stories</em>, not just things.
            </h2>
            <div className="mt-10 space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                mprjan began in a small studio with a simple idea: surround yourself with fewer, better objects. Each piece in our collection is made by an independent maker we know by name — potters, weavers, woodworkers.
              </p>
              <p>
                We visit their workshops. We wait for the kiln. And we bring you the results, honestly priced and built to last a lifetime.
              </p>
            </div>
            <dl className="mt-12 grid grid-cols-3 gap-8 border-t border-border pt-8">
              <div><dt className="font-display text-3xl text-clay">12</dt><dd className="text-sm text-muted-foreground mt-1">Independent makers</dd></div>
              <div><dt className="font-display text-3xl text-clay">4</dt><dd className="text-sm text-muted-foreground mt-1">Countries</dd></div>
              <div><dt className="font-display text-3xl text-clay">100%</dt><dd className="text-sm text-muted-foreground mt-1">Handmade</dd></div>
            </dl>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 md:px-12 lg:px-24 py-24 md:py-32 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-6">Get in touch</p>
        <h2 className="font-display text-4xl md:text-6xl text-ink max-w-3xl mx-auto leading-tight">
          Questions, custom orders,<br/>or just to say <em className="italic text-clay">hello</em>.
        </h2>
        <p className="mt-8 text-lg text-muted-foreground max-w-xl mx-auto">
          Message us directly on WhatsApp — we usually reply within a few hours.
        </p>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#25D366] px-8 py-4 text-base font-medium text-white hover:brightness-95 transition-all shadow-lg shadow-[#25D366]/20"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          Chat on WhatsApp
        </a>
        <p className="mt-6 text-sm text-muted-foreground">or email <a href="mailto:hello@mprjan.com" className="text-ink underline underline-offset-4">hello@mprjan.com</a></p>
      </section>

      <footer className="border-t border-border px-6 md:px-12 lg:px-24 py-10 flex flex-wrap items-center justify-between gap-4">
        <p className="font-display text-xl text-ink">mprjan</p>
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} mprjan. Site by <a href="#" className="text-ink hover:underline underline-offset-4">West Web</a>.</p>
      </footer>
    </div>
  );
}
