import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { money } from "@/lib/format";
import type { ProductCard as ProductCardType } from "@/lib/types";

export function ProductCard({ product, currency = "MAD" }: { product: ProductCardType; currency?: string }) {
  const image = product.images[0];
  const stock = product.variants.reduce((sum, variant) => sum + variant.stock, 0);

  return (
    <article className="group plan-panel bg-paper p-3">
      <Link href={`/products/${product.slug}`} className="block overflow-hidden bg-mist">
        <div className="relative aspect-[4/5]">
          {image && (
            <Image
              src={image.url}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          )}
          <div className="absolute left-3 top-3 flex flex-wrap gap-2">
            {product.isNew && <span className="bg-chartreuse px-3 py-1 text-xs font-bold uppercase text-ink">Trouvaille</span>}
            {product.bestSeller && <span className="bg-oxide px-3 py-1 text-xs font-bold uppercase text-paper">Convoite</span>}
          </div>
        </div>
      </Link>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <Link href={`/products/${product.slug}`} className="font-semibold text-ink hover:underline">
            {product.name}
          </Link>
          <p className="mt-1 text-sm text-taupe">{product.category.name}</p>
          <p className="mt-2 text-xs font-bold uppercase tracking-[0.14em] text-verdigris">
            {stock > 0 ? `${stock} piece${stock > 1 ? "s" : ""} en rayon` : "Rupture"}
          </p>
        </div>
        <div className="text-right">
          <div className="font-semibold">{money(product.price, currency)}</div>
          {product.compareAtPrice && <div className="text-sm text-taupe line-through">{money(product.compareAtPrice, currency)}</div>}
        </div>
      </div>
      <Link href={`/products/${product.slug}`} className="mt-4 inline-flex items-center gap-2 border-t border-ink/15 pt-3 text-sm font-bold">
        <ShoppingBag size={16} /> Voir la fiche
      </Link>
    </article>
  );
}
