"use client";

import { useActionState } from "react";
import { Plus } from "lucide-react";
import { createProduct } from "@/lib/actions";
import { FormMessage } from "./form-message";
import type { CategoryView, CollectionView } from "@/lib/types";

export function ProductForm({ categories, collections }: { categories: CategoryView[]; collections: CollectionView[] }) {
  const [state, action, pending] = useActionState(createProduct, null);
  return (
    <form action={action} className="grid gap-4 rounded-md bg-white p-5 shadow-soft">
      <div>
        <h2 className="font-display text-3xl font-semibold">Ajouter un produit</h2>
        <p className="mt-1 text-sm text-taupe">Images multiples via URLs, separees par une virgule ou une ligne.</p>
      </div>
      <FormMessage state={state} />
      <div className="grid gap-4 md:grid-cols-2">
        <label><span className="label mb-2 block">Nom</span><input className="input" name="name" required /></label>
        <label><span className="label mb-2 block">Slug</span><input className="input" name="slug" placeholder="auto si vide" /></label>
        <label><span className="label mb-2 block">Prix</span><input className="input" name="price" type="number" min="0" step="0.01" required /></label>
        <label><span className="label mb-2 block">Prix barre</span><input className="input" name="compareAtPrice" type="number" min="0" step="0.01" /></label>
        <label><span className="label mb-2 block">Categorie</span><select className="input" name="categoryId" required>{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label>
        <label><span className="label mb-2 block">Collection</span><select className="input" name="collectionId"><option value="">Aucune</option>{collections.map((collection) => <option key={collection.id} value={collection.id}>{collection.name}</option>)}</select></label>
        <label><span className="label mb-2 block">Tailles</span><input className="input" name="sizes" defaultValue="S, M, L" required /></label>
        <label><span className="label mb-2 block">Couleurs</span><input className="input" name="colors" defaultValue="Noir, Beige" required /></label>
        <label><span className="label mb-2 block">Stock par variante</span><input className="input" name="stock" type="number" defaultValue={10} min={0} required /></label>
        <label className="md:col-span-2"><span className="label mb-2 block">Description courte</span><input className="input" name="shortDescription" required /></label>
        <label className="md:col-span-2"><span className="label mb-2 block">Description longue</span><textarea className="input min-h-28" name="longDescription" required /></label>
        <label className="md:col-span-2"><span className="label mb-2 block">Images</span><textarea className="input min-h-24" name="images" required placeholder="https://..." /></label>
      </div>
      <div className="flex flex-wrap gap-4 text-sm">
        {[
          ["active", "Actif"],
          ["featured", "Mis en avant"],
          ["isNew", "Nouveaute"],
          ["bestSeller", "Meilleure vente"]
        ].map(([name, label]) => (
          <label key={name} className="inline-flex items-center gap-2"><input type="checkbox" name={name} defaultChecked={name === "active"} /> {label}</label>
        ))}
      </div>
      <button className="btn-primary w-fit" disabled={pending}><Plus size={18} /> Ajouter</button>
    </form>
  );
}
