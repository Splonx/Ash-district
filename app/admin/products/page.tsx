import Image from "next/image";
import { AdminShell } from "@/components/admin/admin-shell";
import { ProductForm } from "@/components/admin/product-form";
import { requireAdmin } from "@/lib/auth";
import { getAdminProducts, getCategories, getCollections, getStoreSettings } from "@/lib/data";
import { money } from "@/lib/format";

export default async function AdminProductsPage() {
  await requireAdmin();
  const [products, categories, collections, settings] = await Promise.all([getAdminProducts(), getCategories(), getCollections(), getStoreSettings()]);

  return (
    <AdminShell title="Gestion produits">
      <div className="grid gap-6">
        <ProductForm categories={categories} collections={collections} />
        <div className="rounded-md bg-white p-5 shadow-soft">
          <h2 className="font-display text-3xl font-semibold">Produits</h2>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="text-xs uppercase text-taupe">
                <tr><th className="py-3">Produit</th><th>Prix</th><th>Categorie</th><th>Stock</th><th>Statuts</th></tr>
              </thead>
              <tbody className="divide-y divide-black/10">
                {products.map((product) => (
                  <tr key={product.id}>
                    <td className="py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative h-14 w-14 overflow-hidden rounded-md bg-mist">
                          {product.images[0] && <Image src={product.images[0].url} alt={product.name} fill className="object-cover" />}
                        </div>
                        <div><strong>{product.name}</strong><div className="text-taupe">{product.slug}</div></div>
                      </div>
                    </td>
                    <td>{money(product.price, settings.currency)}</td>
                    <td>{product.category.name}</td>
                    <td>{product.variants.reduce((sum, variant) => sum + variant.stock, 0)}</td>
                    <td className="space-x-2">
                      {product.active && <Badge>Actif</Badge>}
                      {product.featured && <Badge>Home</Badge>}
                      {product.isNew && <Badge>New</Badge>}
                      {product.bestSeller && <Badge>Best</Badge>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full bg-mist px-2 py-1 text-xs font-semibold">{children}</span>;
}
