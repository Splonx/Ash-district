import type { Metadata } from "next";
import { CatalogFilters } from "@/components/catalog-filters";
import { ProductGrid } from "@/components/product-grid";
import { getCategories, getProducts, getStoreSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Catalogue",
  description: "Catalogue Ash District avec filtres par categorie, taille, couleur, prix et nouveaute."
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
      <div className="mb-8 max-w-2xl">
        <p className="label">Catalogue</p>
        <h1 className="mt-2 font-display text-5xl font-semibold">Toutes les pieces</h1>
        <p className="mt-4 text-taupe">Recherchez, filtrez et triez les produits Ash District.</p>
      </div>
      <CatalogFilters categories={categories} searchParams={params} />
      <div className="mt-10">
        <ProductGrid products={products} currency={settings.currency} />
      </div>
    </div>
  );
}
