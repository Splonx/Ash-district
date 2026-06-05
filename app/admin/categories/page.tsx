import { Trash2 } from "lucide-react";
import { AdminShell } from "@/components/admin/admin-shell";
import { createCategory, deleteCategory } from "@/lib/actions";
import { requireAdmin } from "@/lib/auth";
import { getAdminCategories } from "@/lib/data";

export default async function AdminCategoriesPage() {
  await requireAdmin();
  const categories = await getAdminCategories();
  return (
    <AdminShell title="Gestion categories">
      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <form action={createCategory} className="h-fit rounded-md bg-white p-5 shadow-soft">
          <h2 className="font-display text-3xl font-semibold">Ajouter</h2>
          <div className="mt-5 grid gap-4">
            <label><span className="label mb-2 block">Nom</span><input className="input" name="name" required /></label>
            <label><span className="label mb-2 block">Description</span><textarea className="input min-h-24" name="description" /></label>
            <button className="btn-primary">Ajouter</button>
          </div>
        </form>
        <div className="rounded-md bg-white p-5 shadow-soft">
          <h2 className="font-display text-3xl font-semibold">Categories</h2>
          <div className="mt-5 grid gap-3">
            {categories.map((category) => (
              <div key={category.id} className="flex items-center justify-between rounded-md bg-mist p-3">
                <div><strong>{category.name}</strong><div className="text-sm text-taupe">{category.slug}</div></div>
                <form action={deleteCategory}>
                  <input type="hidden" name="id" value={category.id} />
                  <button className="btn-secondary !px-3 !py-2" aria-label="Supprimer"><Trash2 size={16} /></button>
                </form>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
