import { AdminShell } from "@/components/admin/admin-shell";
import { SettingsForm } from "@/components/admin/settings-form";
import { requireAdmin } from "@/lib/auth";
import { getStoreSettings } from "@/lib/data";

export default async function AdminSettingsPage() {
  await requireAdmin();
  const settings = await getStoreSettings();
  return (
    <AdminShell title="Parametres boutique">
      <SettingsForm settings={settings} />
    </AdminShell>
  );
}
