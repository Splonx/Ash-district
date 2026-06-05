import { AdminShell } from "@/components/admin/admin-shell";
import { updateOrderStatus } from "@/lib/actions";
import { requireAdmin } from "@/lib/auth";
import { getOrders, getStoreSettings } from "@/lib/data";
import { money, orderStatusLabel } from "@/lib/format";

const statuses = ["PENDING", "CONFIRMED", "PREPARING", "SHIPPED", "DELIVERED", "CANCELLED"];

export default async function AdminOrdersPage() {
  await requireAdmin();
  const [orders, settings] = await Promise.all([getOrders(), getStoreSettings()]);
  return (
    <AdminShell title="Gestion commandes">
      <div className="rounded-md bg-white p-5 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-3xl font-semibold">Commandes</h2>
          <a href="/api/admin/orders.csv" className="btn-secondary">Export CSV</a>
        </div>
        <div className="mt-5 grid gap-4">
          {orders.length ? orders.map((order: any) => (
            <div key={order.id} className="rounded-md border border-black/10 p-4">
              <div className="grid gap-4 lg:grid-cols-[1fr_1fr_220px]">
                <div>
                  <strong>{order.orderNumber}</strong>
                  <p className="mt-1 text-sm text-taupe">{order.customer.fullName} - {order.customer.phone}</p>
                  <p className="mt-1 text-sm text-taupe">{order.address}, {order.city}</p>
                </div>
                <div className="text-sm">
                  {order.items.map((item: any) => (
                    <div key={item.id} className="flex justify-between gap-3">
                      <span>{item.quantity}x {item.productName} ({item.size}/{item.color})</span>
                      <strong>{money(Number(item.lineTotal), settings.currency)}</strong>
                    </div>
                  ))}
                  <div className="mt-2 border-t border-black/10 pt-2 font-semibold">Total: {money(Number(order.total), settings.currency)}</div>
                </div>
                <form action={updateOrderStatus} className="grid gap-2">
                  <input type="hidden" name="id" value={order.id} />
                  <select className="input" name="status" defaultValue={order.status}>
                    {statuses.map((status) => <option key={status} value={status}>{orderStatusLabel(status)}</option>)}
                  </select>
                  <textarea className="input min-h-20" name="internalNote" defaultValue={order.internalNote || ""} placeholder="Note interne" />
                  <button className="btn-primary !py-2">Mettre a jour</button>
                </form>
              </div>
            </div>
          )) : <p className="rounded-md bg-mist p-5 text-sm text-taupe">Aucune commande pour le moment.</p>}
        </div>
      </div>
    </AdminShell>
  );
}
