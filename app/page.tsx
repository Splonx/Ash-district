import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Recycle, Ruler, ShieldCheck, Truck } from "lucide-react";
import { getCollections, getProducts, getStoreSettings } from "@/lib/data";
import { ProductGrid } from "@/components/product-grid";

export default async function HomePage() {
  const [settings, collections, newest, best] = await Promise.all([
    getStoreSettings(),
    getCollections(),
    getProducts({ isNew: true }),
    getProducts({ bestSeller: true, sort: "popular" })
  ]);

  return (
    <div>
      <section className="relative min-h-[82vh] overflow-hidden bg-ink text-paper">
        {settings.heroImageUrl && (
          <Image src={settings.heroImageUrl} alt="Ash District - selection de vetements reutilises" fill priority className="object-cover opacity-62" />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,22,20,.92)_0%,rgba(18,22,20,.62)_42%,rgba(18,22,20,.22)_100%)]" />
        <div className="container relative z-10 grid min-h-[82vh] content-end gap-10 py-12 md:grid-cols-[1fr_340px] md:items-end">
          <div className="max-w-4xl pb-8">
            <p className="mb-5 inline-flex border border-chartreuse/70 px-3 py-2 text-xs font-bold uppercase tracking-[0.22em] text-chartreuse">
              Seconde main / Pieces uniques / Maroc
            </p>
            <h1 className="font-display text-6xl font-semibold leading-[0.95] md:text-8xl">{settings.heroTitle}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-paper/82 md:text-xl">{settings.heroSubtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="btn-primary !bg-chartreuse !text-ink hover:!bg-paper">
                Trouver une piece <ArrowRight size={18} />
              </Link>
              <Link href="/track" className="btn-secondary !border-paper/25 !bg-ink/30 !text-paper hover:!bg-paper/10">
                Suivre ma commande
              </Link>
            </div>
          </div>
          <div className="grid gap-3 border-l border-paper/25 pl-5 text-sm text-paper/78">
            <div className="text-5xl font-black text-chartreuse">01</div>
            <p>Chaque stock est court. Ici, un produit ressemble plus a une trouvaille qu'a une reference produite en masse.</p>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <span className="border border-paper/20 p-3">Controle</span>
              <span className="border border-paper/20 p-3">Nettoyage</span>
              <span className="border border-paper/20 p-3">Mesure</span>
              <span className="border border-paper/20 p-3">Dispatch</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-16">
        <div className="mb-8 grid gap-4 md:grid-cols-[0.7fr_1fr] md:items-end">
          <div>
            <p className="label">Plan de selection</p>
            <h2 className="mt-2 font-display text-5xl font-semibold">Lots curates comme des espaces</h2>
          </div>
          <p className="text-taupe md:max-w-xl">Ash District fonctionne comme un atelier: on repere, on classe, on mesure, puis on remet en circulation les pieces qui ont encore quelque chose a dire.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-[1.2fr_0.8fr_1fr]">
          {collections.slice(0, 3).map((collection) => (
            <Link key={collection.slug} href={`/products?collection=${collection.slug}`} className="group plan-panel cut-corner relative min-h-96 overflow-hidden bg-ink text-paper">
              {collection.imageUrl && <Image src={collection.imageUrl} alt={collection.name} fill className="object-cover opacity-78 transition duration-500 group-hover:scale-105" />}
              <div className="absolute inset-x-0 bottom-0 bg-ink/88 p-5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-chartreuse">Collection reutilisee</p>
                <h3 className="mt-2 font-display text-3xl font-semibold">{collection.name}</h3>
                <p className="mt-2 text-sm text-paper/70">Explorer le lot</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-coal py-16 text-paper">
        <div className="container">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label !text-chartreuse">Nouveaux arrivages</p>
              <h2 className="mt-2 font-display text-5xl font-semibold">Pieces fraichement trouvees</h2>
            </div>
            <Link href="/products" className="btn-secondary !border-paper/20 !bg-paper !text-ink">Catalogue complet</Link>
          </div>
          <ProductGrid products={newest.slice(0, 4)} currency={settings.currency} />
        </div>
      </section>

      <section className="container py-16">
        <div className="mb-8 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="label">Objets convoites</p>
            <h2 className="mt-2 font-display text-5xl font-semibold">Ce qui part vite</h2>
          </div>
          <div className="plan-panel max-w-sm p-4 text-sm text-taupe">
            Une piece reutilisee a rarement un vrai restock. Si elle colle a votre taille, elle ne restera pas longtemps en rayon.
          </div>
        </div>
        <ProductGrid products={best.slice(0, 4)} currency={settings.currency} />
      </section>

      <section className="bg-mist py-14">
        <div className="container grid gap-4 md:grid-cols-4">
          {[
            [Recycle, "Reutilise", "Chaque piece remet de la matiere en circulation."],
            [Ruler, "Mesure", "Tailles, etat et details verifies avant publication."],
            [ShieldCheck, "Controle", "Photos propres, stock visible, paiement a la livraison."],
            [Truck, "Dispatch", "Livraison configurable et suivi par numero de commande."]
          ].map(([Icon, title, text]) => (
            <div key={String(title)} className="plan-panel p-5">
              <Icon className="text-oxide" size={24} />
              <h3 className="mt-4 font-semibold">{String(title)}</h3>
              <p className="mt-2 text-sm leading-6 text-taupe">{String(text)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
