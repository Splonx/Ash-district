import type { Metadata } from "next";
import { CatalogFilters } from "@/components/catalog-filters";
import { ProductGrid } from "@/components/product-grid";
import { getCategories, getProducts, getStoreSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Catalogue",
  description: "Catalogue Ash District de vetements reutilises, archives streetwear et pieces seconde main."
};

export default async function ProductsPage({
  searchParams
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const value = (key: string) => (Array.isArray(params[key]) ? params[key]?.[0] : params[key]);
  const [settings, categories, products] = await Promise.all([
    getStoreSettings(),
    getCategories(),
    getProducts({
      q: value("q"),
      category: value("category"),
      size: value("size"),
      color: value("color"),
      min: value("min") ? Number(value("min")) : undefined,
      max: value("max") ? Number(value("max")) : undefined,
      sort: value("sort")
    })
  ]);

  return (
    <div className="container py-10">
      <div className="mb-8 grid gap-4 md:grid-cols-[1fr_360px] md:items-end">
        <div>
          <p className="label">Inventaire vivant</p>
          <h1 className="mt-2 font-display text-5xl font-semibold md:text-6xl">Pieces reutilisees en rayon</h1>
          <p className="mt-4 max-w-2xl text-taupe">Filtrez par famille, taille, couleur et prix. Les stocks sont courts: beaucoup de pieces sont des exemplaires uniques.</p>
        </div>
        <div className="plan-panel p-4 text-sm text-taupe">
          <strong className="block text-ink">Note d'atelier</strong>
          Les pieces sont inspectees avant publication. Les petites traces d'usage sont documentees comme une partie de leur histoire.
        </div>
      </div>
      <CatalogFilters categories={categories} searchParams={params} />
      <div className="mt-10">
        <ProductGrid products={products} currency={settings.currency} />
      </div>
    </div>
  );
}
