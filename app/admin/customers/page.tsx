import { AdminShell } from "@/components/admin/admin-shell";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function AdminCustomersPage() {
  await requireAdmin();
  let customers: any[] = [];
  try {
    customers = await prisma.customer.findMany({ include: { orders: true }, orderBy: { createdAt: "desc" } });
  } catch {}

  return (
    <AdminShell title="Gestion clients">
      <div className="rounded-md bg-white p-5 shadow-soft">
        <h2 className="font-display text-3xl font-semibold">Clients</h2>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="text-xs uppercase text-taupe"><tr><th className="py-3">Client</th><th>Telephone</th><th>Email</th><th>Adresse</th><th>Commandes</th></tr></thead>
            <tbody className="divide-y divide-black/10">
              {customers.map((customer) => (
                <tr key={customer.id}>
                  <td className="py-3 font-semibold">{customer.fullName}</td>
                  <td>{customer.phone}</td>
                  <td>{customer.email || "-"}</td>
                  <td>{customer.address}, {customer.city}</td>
                  <td>{customer.orders.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!customers.length && <p className="rounded-md bg-mist p-5 text-sm text-taupe">Aucun client pour le moment.</p>}
        </div>
      </div>
    </AdminShell>
  );
}
