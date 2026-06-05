import type { ProductCard as ProductCardType } from "@/lib/types";
import { ProductCard } from "./product-card";

export function ProductGrid({ products, currency }: { products: ProductCardType[]; currency: string }) {
  if (!products.length) {
    return (
      <div className="rounded-md border border-dashed border-black/20 bg-white p-10 text-center">
        <h2 className="font-display text-2xl">Aucun produit trouve</h2>
        <p className="mt-2 text-sm text-taupe">Essayez de modifier les filtres ou revenez plus tard.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} currency={currency} />
      ))}
    </div>
  );
}
