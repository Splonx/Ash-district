import { Search, SlidersHorizontal } from "lucide-react";
import type { CategoryView } from "@/lib/types";

export function CatalogFilters({
  categories,
  searchParams
}: {
  categories: CategoryView[];
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const value = (key: string) => (Array.isArray(searchParams[key]) ? searchParams[key]?.[0] : searchParams[key]) || "";

  return (
    <form className="plan-panel grid gap-3 p-4 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr_auto]">
      <label className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-taupe" size={18} />
        <input name="q" defaultValue={value("q")} className="input pl-10" placeholder="Rechercher une piece" />
      </label>
      <select name="category" defaultValue={value("category")} className="input">
        <option value="">Famille</option>
        {categories.map((category) => (
          <option key={category.slug} value={category.slug}>{category.name}</option>
        ))}
      </select>
      <select name="size" defaultValue={value("size")} className="input">
        <option value="">Taille</option>
        {["XS", "S", "M", "L", "XL", "Unique"].map((size) => (
          <option key={size}>{size}</option>
        ))}
      </select>
      <select name="color" defaultValue={value("color")} className="input">
        <option value="">Couleur</option>
        {["Graphite", "Bleu delave", "Toile brute", "Vert use", "Blanc lave", "Cuivre"].map((color) => (
          <option key={color}>{color}</option>
        ))}
      </select>
      <select name="sort" defaultValue={value("sort")} className="input">
        <option value="new">Dernieres trouvailles</option>
        <option value="popular">Plus convoitees</option>
        <option value="price-asc">Prix croissant</option>
        <option value="price-desc">Prix decroissant</option>
      </select>
      <button className="btn-primary" type="submit">
        <SlidersHorizontal size={18} /> Filtrer
      </button>
    </form>
  );
}
