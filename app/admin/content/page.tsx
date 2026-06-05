import { AdminShell } from "@/components/admin/admin-shell";
import { SettingsForm } from "@/components/admin/settings-form";
import { requireAdmin } from "@/lib/auth";
import { getStoreSettings } from "@/lib/data";

export default async function AdminContentPage() {
  await requireAdmin();
  const settings = await getStoreSettings();
  return (
    <AdminShell title="Gestion contenu site">
      <div className="grid gap-6">
        <SettingsForm settings={settings} contentOnly />
        <div className="rounded-md bg-white p-5 shadow-soft">
          <h2 className="font-display text-3xl font-semibold">Sections accueil</h2>
          <p className="mt-2 text-sm text-taupe">Les sections Collections, Nouveautes, Meilleures ventes et Avantages sont alimentees automatiquement par les produits marques dans l'admin.</p>
        </div>
      </div>
    </AdminShell>
  );
}
