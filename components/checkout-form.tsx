"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, useActionState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { createOrder } from "@/lib/actions";
import { money } from "@/lib/format";
import type { CartLine, StoreView } from "@/lib/types";

export function CheckoutForm({ settings }: { settings: StoreView }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [state, action, pending] = useActionState(createOrder, null);

  useEffect(() => {
    setLines(JSON.parse(localStorage.getItem("ashdistrict_cart") || "[]"));
  }, []);

  useEffect(() => {
    if (state?.success) {
      localStorage.removeItem("ashdistrict_cart");
      window.dispatchEvent(new Event("cart:update"));
    }
  }, [state]);

  const subtotal = useMemo(() => lines.reduce((sum, line) => sum + line.price * line.quantity, 0), [lines]);
  const shipping = settings.freeShippingFrom && subtotal >= settings.freeShippingFrom ? 0 : settings.shippingFee;
  const total = subtotal + shipping;

  if (state?.success) {
    return (
      <div className="container py-16">
        <div className="mx-auto max-w-xl rounded-md bg-white p-8 text-center shadow-soft">
          <CheckCircle2 className="mx-auto text-sand" size={46} />
          <h1 className="mt-4 font-display text-4xl font-semibold">Commande confirmee</h1>
          <p className="mt-3 text-taupe">Votre numero de commande est:</p>
          <div className="mt-4 rounded-md bg-mist p-4 text-2xl font-bold">{state.success}</div>
          <Link href={`/track?order=${state.success}`} className="btn-primary mt-6">Suivre la commande</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container grid gap-8 py-10 lg:grid-cols-[1fr_360px]">
      <form action={action} className="rounded-md bg-white p-6 shadow-soft">
        <input type="hidden" name="lines" value={JSON.stringify(lines)} />
        <p className="label">Checkout</p>
        <h1 className="mt-2 font-display text-5xl font-semibold">Finaliser la commande</h1>
        {state?.error && <div className="mt-5 rounded-md bg-red-50 p-3 text-sm text-red-700">{state.error}</div>}
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <label><span className="label mb-2 block">Nom complet</span><input className="input" name="fullName" required /></label>
          <label><span className="label mb-2 block">Telephone</span><input className="input" name="phone" required /></label>
          <label><span className="label mb-2 block">Email</span><input className="input" name="email" type="email" /></label>
          <label><span className="label mb-2 block">Ville</span><input className="input" name="city" list="cities" required /></label>
          <datalist id="cities">
            {settings.deliveredCities.map((city) => <option key={city} value={city} />)}
          </datalist>
          <label className="md:col-span-2"><span className="label mb-2 block">Adresse</span><input className="input" name="address" required /></label>
          <label className="md:col-span-2"><span className="label mb-2 block">Notes commande</span><textarea className="input min-h-28" name="notes" /></label>
          <label className="md:col-span-2"><span className="label mb-2 block">Methode paiement</span>
            <select className="input" name="paymentMethod" defaultValue="CASH_ON_DELIVERY">
              <option value="CASH_ON_DELIVERY">Paiement a la livraison</option>
              <option value="ONLINE" disabled={!settings.onlinePaymentEnabled}>Paiement en ligne {settings.onlinePaymentEnabled ? "" : "(desactive)"}</option>
            </select>
          </label>
        </div>
        <button className="btn-primary mt-6" disabled={pending || lines.length === 0}>
          {pending && <Loader2 className="animate-spin" size={18} />}
          Confirmer la commande
        </button>
      </form>
      <aside className="h-fit rounded-md bg-ink p-6 text-white">
        <h2 className="font-display text-3xl font-semibold">Resume</h2>
        <div className="mt-6 grid gap-3">
          {lines.map((line) => (
            <div key={`${line.productId}-${line.size}-${line.color}`} className="flex justify-between gap-3 text-sm">
              <span className="text-white/70">{line.quantity}x {line.name}</span>
              <strong>{money(line.price * line.quantity, settings.currency)}</strong>
            </div>
          ))}
          {!lines.length && <p className="text-sm text-white/70">Votre panier est vide.</p>}
          <div className="border-t border-white/15 pt-3 text-sm">
            <div className="flex justify-between"><span className="text-white/70">Livraison</span><strong>{shipping === 0 ? "Offerte" : money(shipping, settings.currency)}</strong></div>
            <div className="mt-3 flex justify-between text-lg"><span>Total</span><strong>{money(total, settings.currency)}</strong></div>
          </div>
        </div>
      </aside>
    </div>
  );
}
