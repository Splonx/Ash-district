import Link from "next/link";
import type { CategoryView, StoreView } from "@/lib/types";

export function Footer({ settings, categories }: { settings: StoreView; categories: CategoryView[] }) {
  return (
    <footer className="mt-20 border-t border-black/10 bg-ink text-white">
      <div className="container grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="font-display text-3xl font-semibold">{settings.storeName}</div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">{settings.heroSubtitle}</p>
        </div>
        <div className="grid gap-3 text-sm text-white/70">
          <strong className="text-white">Boutique</strong>
          {categories.slice(0, 5).map((category) => (
            <Link key={category.slug} href={`/products?category=${category.slug}`}>{category.name}</Link>
          ))}
        </div>
        <div className="grid gap-3 text-sm text-white/70">
          <strong className="text-white">Aide</strong>
          <Link href="/shipping-returns">Livraison & retours</Link>
          <Link href="/track">Suivi commande</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/terms">Conditions generales</Link>
        </div>
        <div className="grid gap-3 text-sm text-white/70">
          <strong className="text-white">Contact</strong>
          {settings.contactEmail && <span>{settings.contactEmail}</span>}
          {settings.whatsapp && <span>{settings.whatsapp}</span>}
          <Link href="/privacy">Politique confidentialite</Link>
        </div>
      </div>
    </footer>
  );
}
