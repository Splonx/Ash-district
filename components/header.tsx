"use client";

import Link from "next/link";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { CategoryView, StoreView } from "@/lib/types";

export function Header({ settings, categories }: { settings: StoreView; categories: CategoryView[] }) {
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const update = () => {
      const cart = JSON.parse(localStorage.getItem("ashdistrict_cart") || "[]") as { quantity: number }[];
      setCount(cart.reduce((sum, item) => sum + item.quantity, 0));
    };
    update();
    window.addEventListener("cart:update", update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener("cart:update", update);
      window.removeEventListener("storage", update);
    };
  }, []);

  const nav = (
    <>
      <Link href="/products" onClick={() => setOpen(false)}>Catalogue</Link>
      {categories.slice(0, 4).map((category) => (
        <Link key={category.slug} href={`/products?category=${category.slug}`} onClick={() => setOpen(false)}>
          {category.name}
        </Link>
      ))}
      <Link href="/track" onClick={() => setOpen(false)}>Suivi</Link>
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-ink/20 bg-paper/92 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-4">
        <button className="btn-secondary !px-3 !py-2 md:hidden" onClick={() => setOpen(true)} aria-label="Ouvrir le menu">
          <Menu size={18} />
        </button>
        <Link href="/" className="font-display text-2xl font-semibold text-ink">
          {settings.storeName}
          <span className="ml-3 hidden align-middle text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-verdigris md:inline">Second hand district</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-bold text-coal md:flex">{nav}</nav>
        <div className="flex items-center gap-2">
          <Link href="/products" className="btn-secondary !px-3 !py-2" aria-label="Recherche produits">
            <Search size={18} />
          </Link>
          <Link href="/cart" className="relative inline-flex h-10 w-10 items-center justify-center rounded-sm bg-ink text-paper">
            <ShoppingBag size={18} />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center bg-chartreuse px-1 text-xs font-bold text-ink">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 bg-ink/40 md:hidden">
          <div className="h-full w-[84%] max-w-sm bg-paper p-5 shadow-soft">
            <div className="mb-8 flex items-center justify-between">
              <span className="font-display text-2xl font-semibold">{settings.storeName}</span>
              <button className="btn-secondary !px-3 !py-2" onClick={() => setOpen(false)} aria-label="Fermer le menu">
                <X size={18} />
              </button>
            </div>
            <nav className="grid gap-5 text-lg font-medium">{nav}</nav>
          </div>
        </div>
      )}
    </header>
  );
}
