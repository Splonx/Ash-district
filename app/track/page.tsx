import { findOrder } from "@/lib/data";
import { orderStatusLabel } from "@/lib/format";

export default async function TrackPage({
  searchParams
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const orderNumber = String(params.order || "");
  const phone = String(params.phone || "");
  const order = orderNumber && phone ? await findOrder(orderNumber, phone) : null;

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-2xl">
        <p className="label">Suivi commande</p>
        <h1 className="mt-2 font-display text-5xl font-semibold">Ou est ma commande ?</h1>
        <form className="mt-8 grid gap-3 rounded-md bg-white p-5 shadow-soft md:grid-cols-[1fr_1fr_auto]">
          <input className="input" name="order" defaultValue={orderNumber} placeholder="Numero de commande" required />
          <input className="input" name="phone" defaultValue={phone} placeholder="Telephone" required />
          <button className="btn-primary">Rechercher</button>
        </form>
        {orderNumber && phone && (
          <div className="mt-6 rounded-md bg-white p-6 shadow-soft">
            {order ? (
              <>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-taupe">Commande {order.orderNumber}</p>
                    <h2 className="mt-1 text-2xl font-semibold">{orderStatusLabel(order.status)}</h2>
                  </div>
                  <span className="rounded-full bg-sand px-4 py-2 text-sm font-semibold text-ink">{orderStatusLabel(order.status)}</span>
                </div>
                <div className="mt-6 grid gap-2">
                  {["PENDING", "CONFIRMED", "PREPARING", "SHIPPED", "DELIVERED"].map((status) => (
                    <div key={status} className={`rounded-md p-3 text-sm ${status === order.status ? "bg-ink text-white" : "bg-mist text-taupe"}`}>
                      {orderStatusLabel(status)}
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <p className="text-taupe">Aucune commande trouvee avec ces informations.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
