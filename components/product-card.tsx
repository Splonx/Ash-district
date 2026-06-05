import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { money } from "@/lib/format";
import type { ProductCard as ProductCardType } from "@/lib/types";

export function ProductCard({ product, currency = "MAD" }: { product: ProductCardType; currency?: string }) {
  const image = product.images[0];
  const stock = product.variants.reduce((sum, variant) => sum + variant.stock, 0);

  return (
    <article className="group">
      <Link href={`/products/${product.slug}`} className="block overflow-hidden rounded-md bg-mist">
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
          <div className="absolute left-3 top-3 flex gap-2">
            {product.isNew && <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold">Nouveau</span>}
            {product.bestSeller && <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-ink">Best</span>}
          </div>
        </div>
      </Link>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <Link href={`/products/${product.slug}`} className="font-semibold text-ink hover:underline">
            {product.name}
          </Link>
          <p className="mt-1 text-sm text-taupe">{product.category.name}</p>
          <p className="mt-2 text-xs text-taupe">{stock > 0 ? `${stock} en stock` : "Rupture"}</p>
        </div>
        <div className="text-right">
          <div className="font-semibold">{money(product.price, currency)}</div>
          {product.compareAtPrice && <div className="text-sm text-taupe line-through">{money(product.compareAtPrice, currency)}</div>}
        </div>
      </div>
      <Link href={`/products/${product.slug}`} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
        <ShoppingBag size={16} /> Voir produit
      </Link>
    </article>
  );
}
