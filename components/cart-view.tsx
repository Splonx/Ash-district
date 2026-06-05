"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { money } from "@/lib/format";
import type { CartLine } from "@/lib/types";

export function CartView({ currency, shippingFee, freeShippingFrom }: { currency: string; shippingFee: number; freeShippingFrom?: number | null }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  useEffect(() => {
    setLines(JSON.parse(localStorage.getItem("ashdistrict_cart") || "[]"));
  }, []);

  function persist(next: CartLine[]) {
    setLines(next);
    localStorage.setItem("ashdistrict_cart", JSON.stringify(next));
    window.dispatchEvent(new Event("cart:update"));
  }

  const subtotal = useMemo(() => lines.reduce((sum, line) => sum + line.price * line.quantity, 0), [lines]);
  const shipping = freeShippingFrom && subtotal >= freeShippingFrom ? 0 : shippingFee;
  const total = subtotal + shipping;

  if (!lines.length) {
    return (
      <div className="container py-16">
        <div className="rounded-md border border-dashed border-black/20 bg-white p-12 text-center">
          <h1 className="font-display text-4xl font-semibold">Votre panier est vide</h1>
          <p className="mt-3 text-taupe">Ajoutez quelques pieces avant de passer commande.</p>
          <Link href="/products" className="btn-primary mt-6">Voir le catalogue</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container grid gap-8 py-10 lg:grid-cols-[1fr_360px]">
      <div>
        <p className="label">Panier</p>
        <h1 className="mt-2 font-display text-5xl font-semibold">Votre selection</h1>
        <div className="mt-8 grid gap-4">
          {lines.map((line) => (
            <div key={`${line.productId}-${line.size}-${line.color}`} className="grid gap-4 rounded-md bg-white p-4 shadow-soft sm:grid-cols-[120px_1fr_auto]">
              <div className="relative aspect-square overflow-hidden rounded-md bg-mist">
                {line.image && <Image src={line.image} alt={line.name} fill className="object-cover" />}
              </div>
              <div>
                <Link href={`/products/${line.slug}`} className="font-semibold">{line.name}</Link>
                <p className="mt-1 text-sm text-taupe">{line.size} / {line.color}</p>
                <p className="mt-3 font-semibold">{money(line.price, currency)}</p>
              </div>
              <div className="flex items-center gap-2 sm:flex-col sm:items-end">
                <div className="flex items-center rounded-md border border-black/10">
                  <button className="p-2" aria-label="Diminuer" onClick={() => persist(lines.map((item) => item === line ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item))}>
                    <Minus size={16} />
                  </button>
                  <span className="w-9 text-center text-sm font-semibold">{line.quantity}</span>
                  <button className="p-2" aria-label="Augmenter" onClick={() => persist(lines.map((item) => item === line ? { ...item, quantity: item.quantity + 1 } : item))}>
                    <Plus size={16} />
                  </button>
                </div>
                <button className="btn-secondary !px-3 !py-2" onClick={() => persist(lines.filter((item) => item !== line))} aria-label="Supprimer">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <aside className="h-fit rounded-md bg-ink p-6 text-white">
        <h2 className="font-display text-3xl font-semibold">Total</h2>
        <div className="mt-6 grid gap-3 text-sm">
          <div className="flex justify-between"><span className="text-white/70">Sous-total</span><strong>{money(subtotal, currency)}</strong></div>
          <div className="flex justify-between"><span className="text-white/70">Livraison</span><strong>{shipping === 0 ? "Offerte" : money(shipping, currency)}</strong></div>
          {freeShippingFrom && subtotal < freeShippingFrom && <p className="rounded-md bg-white/10 p-3 text-white/75">Livraison gratuite a partir de {money(freeShippingFrom, currency)}.</p>}
          <div className="border-t border-white/15 pt-3 text-lg">
            <div className="flex justify-between"><span>Total</span><strong>{money(total, currency)}</strong></div>
          </div>
        </div>
        <Link href="/checkout" className="btn-primary mt-6 w-full !bg-sand !text-ink hover:!bg-white">Commander</Link>
      </aside>
    </div>
  );
}
