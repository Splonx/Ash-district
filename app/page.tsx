import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CreditCard, PackageCheck, ShieldCheck, Truck } from "lucide-react";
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
      <section className="bg-ink text-white">
        <div className="container grid min-h-[calc(100vh-64px)] items-center gap-10 py-10 md:grid-cols-[0.95fr_1.05fr]">
          <div className="max-w-xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-sand">Mode urbaine chic</p>
            <h1 className="font-display text-5xl font-semibold leading-tight md:text-7xl">{settings.heroTitle}</h1>
            <p className="mt-5 text-lg leading-8 text-white/72">{settings.heroSubtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="btn-primary !bg-sand !text-ink hover:!bg-white">
                Acheter maintenant <ArrowRight size={18} />
              </Link>
              <Link href="/track" className="btn-secondary !border-white/20 !bg-white/10 !text-white hover:!bg-white/15">
                Suivre ma commande
              </Link>
            </div>
          </div>
          <div className="relative min-h-[420px] overflow-hidden rounded-md bg-white/10 md:min-h-[620px]">
            {settings.heroImageUrl && <Image src={settings.heroImageUrl} alt="Look Ash District" fill priority className="object-cover" />}
            <div className="absolute bottom-4 left-4 right-4 rounded-md bg-white/90 p-4 text-ink backdrop-blur">
              <div className="text-sm font-semibold">Livraison rapide au Maroc</div>
              <div className="mt-1 text-xs text-taupe">Paiement a la livraison disponible.</div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="label">Selections</p>
            <h2 className="mt-2 font-display text-4xl font-semibold">Collections mises en avant</h2>
          </div>
          <Link href="/products" className="hidden text-sm font-semibold md:inline-flex">Tout voir</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {collections.slice(0, 3).map((collection) => (
            <Link key={collection.slug} href={`/products?collection=${collection.slug}`} className="group relative min-h-80 overflow-hidden rounded-md bg-ink text-white">
              {collection.imageUrl && <Image src={collection.imageUrl} alt={collection.name} fill className="object-cover opacity-80 transition group-hover:scale-105" />}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <h3 className="font-display text-3xl font-semibold">{collection.name}</h3>
                <p className="mt-2 text-sm text-white/75">Explorer la collection</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container py-8">
        <div className="mb-8">
          <p className="label">Nouveautes</p>
          <h2 className="mt-2 font-display text-4xl font-semibold">Dernieres pieces</h2>
        </div>
        <ProductGrid products={newest.slice(0, 4)} currency={settings.currency} />
      </section>

      <section className="container py-16">
        <div className="mb-8">
          <p className="label">Favoris clients</p>
          <h2 className="mt-2 font-display text-4xl font-semibold">Meilleures ventes</h2>
        </div>
        <ProductGrid products={best.slice(0, 4)} currency={settings.currency} />
      </section>

      <section className="bg-mist py-14">
        <div className="container grid gap-4 md:grid-cols-4">
          {[
            [Truck, "Livraison", "Frais configurables et gratuite selon montant."],
            [ShieldCheck, "Qualite", "Pieces selectionnees et controlees."],
            [CreditCard, "Paiement securise", "Paiement a la livraison, online pret a activer."],
            [PackageCheck, "Suivi", "Statut commande avec numero et telephone."]
          ].map(([Icon, title, text]) => (
            <div key={String(title)} className="rounded-md bg-white p-5">
              <Icon className="text-sand" size={24} />
              <h3 className="mt-4 font-semibold">{String(title)}</h3>
              <p className="mt-2 text-sm leading-6 text-taupe">{String(text)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
