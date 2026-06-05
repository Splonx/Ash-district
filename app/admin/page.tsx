import { AdminShell } from "@/components/admin/admin-shell";
import { requireAdmin } from "@/lib/auth";
import { getDashboardStats, getStoreSettings } from "@/lib/data";
import { money } from "@/lib/format";

export default async function AdminDashboardPage() {
  await requireAdmin();
  const [stats, settings] = await Promise.all([getDashboardStats(), getStoreSettings()]);
  return (
    <AdminShell title="Dashboard">
      <div className="grid gap-4 md:grid-cols-4">
        <Stat label="Chiffre d'affaires" value={money(stats.revenue, settings.currency)} />
        <Stat label="Commandes" value={String(stats.orders)} />
        <Stat label="Commandes du jour" value={String(stats.todayOrders)} />
        <Stat label="Ruptures faibles" value={String(stats.lowStock)} />
      </div>
      <div className="mt-6 rounded-md bg-white p-6 shadow-soft">
        <h2 className="font-display text-3xl font-semibold">Top produits vendus</h2>
        <div className="mt-4 grid gap-3">
          {stats.topProducts.length ? stats.topProducts.map((item) => (
            <div key={item.name} className="flex justify-between rounded-md bg-mist p-3 text-sm">
              <span>{item.name}</span><strong>{item.quantity}</strong>
            </div>
          )) : <p className="text-sm text-taupe">Aucune vente pour le moment.</p>}
        </div>
      </div>
    </AdminShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-white p-5 shadow-soft">
      <p className="label">{label}</p>
      <div className="mt-3 text-3xl font-bold">{value}</div>
    </div>
  );
}
